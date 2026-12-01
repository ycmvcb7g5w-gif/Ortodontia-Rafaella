import { useEffect, useState, type FormEvent } from 'react';
import {
  Baby,
  CalendarCheck,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Star,
  UserCheck,
} from 'lucide-react';
import { buildWhatsappUrl, SITE_CONFIG } from '../data/clinicData';
import { InstagramIcon, MagneticWrap, WhatsAppIcon } from './ClinicPrimitives';

interface BookingSectionProps {
  preselectedService?: string;
  averageRating: number;
  totalReviewsCount: number;
  onOpenRatingTab: () => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  guardianName?: string;
  childName?: string;
  childAge?: string;
  notes?: string;
}

export function BookingSection({
  preselectedService,
  averageRating,
  totalReviewsCount,
  onOpenRatingTab,
}: BookingSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(
    preselectedService || (SITE_CONFIG.treatments[0]?.title ?? '')
  );
  const [intent, setIntent] = useState<'agendar' | 'duvida'>('agendar');
  const [period, setPeriod] = useState('Manhã (08h30 às 12h00)');
  const [guardianName, setGuardianName] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<{ whatsappUrl: string; summaryText: string } | null>(
    null
  );

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setPrepared(null);
    }
  }, [preselectedService]);

  const isPediatric =
    service.toLowerCase().includes('infantil') || service === 'Ortopedia infantil';

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (fullName.trim().length < 3) errs.fullName = 'Informe seu nome completo.';
    if (phone.replace(/\D/g, '').length < 10)
      errs.phone = 'Informe um telefone/WhatsApp válido com DDD.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = 'Informe um e-mail válido.';
    if (!service.trim()) errs.service = 'Selecione o serviço desejado.';

    if (isPediatric) {
      if (guardianName.trim().length < 3) {
        errs.guardianName = 'Informe o nome completo do responsável que acompanhará a criança.';
      }
      if (childName.trim().length < 2) {
        errs.childName = 'Informe o nome completo da criança.';
      }
      if (!childAge.trim()) {
        errs.childAge = 'Informe a idade da criança.';
      }
    }

    if (notes.trim().length < 4) {
      errs.notes =
        intent === 'agendar'
          ? 'Informe brevemente o motivo da consulta ou melhor dia da semana.'
          : 'Escreva qual dúvida você gostaria de esclarecer sobre este tratamento.';
    }
    return errs;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const intentLabel =
      intent === 'agendar' ? 'Agendamento de consulta' : 'Tirar dúvidas sobre o serviço';
    const lines = [
      `Olá, ${SITE_CONFIG.brand.shortName}! Preenchi meu atendimento pelo site:`,
      '',
      `• Objetivo: ${intentLabel}`,
      `• Serviço desejado: ${service}`,
      `• Nome completo: ${fullName.trim()}`,
      `• WhatsApp/Telefone: ${phone.trim()}`,
      `• E-mail: ${email.trim()}`,
      `• Preferência de horário: ${period}`,
    ];

    if (isPediatric) {
      lines.push(
        '• Atendimento Infantil (Ortopedia Infantil):',
        `  - Responsável acompanhante: ${guardianName.trim()}`,
        `  - Nome da criança: ${childName.trim()}`,
        `  - Idade da criança: ${childAge.trim()}`
      );
    }

    lines.push(`• Mensagem / Observações: ${notes.trim()}`);
    const summaryText = lines.join('\n');
    const whatsappUrl = buildWhatsappUrl(summaryText);
    setPrepared({ whatsappUrl, summaryText });
  };

  return (
    <section
      id="agendamento"
      data-bg="#EFE7DC"
      className="relative bg-[#EFE7DC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#8C6D4F]/25 bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E543B]">
            AGENDAMENTO &amp; DÚVIDAS PERSONALIZADAS
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#2C241E] sm:text-4xl lg:text-[42px]">
            Agende sua avaliação ou <span className="text-[#7D6044]">tire suas dúvidas</span>
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#5E5247]">
            Preencha seus dados obrigatórios abaixo, escolha o tratamento e informe se deseja
            agendar uma consulta ou esclarecer dúvidas diretamente com o consultório.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="rounded-[26px] border border-[#8C6D4F]/20 bg-white p-6 sm:p-9 shadow-[0_24px_60px_-24px_rgba(44,36,30,0.18)] lg:col-span-7">
            {prepared ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#1EB858]">
                    <CircleCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-[#2C241E]">
                      Seus dados estão prontos para envio!
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5E5247]">
                      Confira o resumo abaixo e clique no botão para enviar sua solicitação
                      diretamente para o WhatsApp da {SITE_CONFIG.brand.shortName} (
                      {SITE_CONFIG.contact.phoneDisplay}).
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#8C6D4F]/20 bg-[#F7F3ED] p-5 text-sm text-[#2C241E] whitespace-pre-line leading-relaxed">
                  {prepared.summaryText}
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <MagneticWrap strength={4} className="w-full sm:w-auto">
                    <a
                      href={prepared.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-md transition-colors hover:bg-[#1EB858]"
                    >
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      <span>Enviar agora pelo WhatsApp</span>
                    </a>
                  </MagneticWrap>
                  <button
                    type="button"
                    onClick={() => setPrepared(null)}
                    className="inline-flex items-center justify-center rounded-full border border-[#8C6D4F]/30 px-5 py-3.5 text-sm font-semibold text-[#2C241E] hover:bg-[#F7F3ED]"
                  >
                    Editar informações
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <span className="block text-sm font-semibold text-[#2C241E]">
                    O que você deseja fazer? <span className="text-[#8C6D4F]">*</span>
                  </span>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setIntent('agendar')}
                      className={`flex items-center justify-center gap-2.5 rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all ${
                        intent === 'agendar'
                          ? 'border-[#7D6044] bg-[#7D6044] text-white shadow-sm'
                          : 'border-[#8C6D4F]/25 bg-[#F7F3ED] text-[#2C241E] hover:border-[#7D6044]'
                      }`}
                    >
                      <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Agendar uma consulta</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIntent('duvida')}
                      className={`flex items-center justify-center gap-2.5 rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all ${
                        intent === 'duvida'
                          ? 'border-[#7D6044] bg-[#7D6044] text-white shadow-sm'
                          : 'border-[#8C6D4F]/25 bg-[#F7F3ED] text-[#2C241E] hover:border-[#7D6044]'
                      }`}
                    >
                      <CircleHelp className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Tirar dúvidas sobre o serviço</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-service" className="block text-sm font-semibold text-[#2C241E]">
                    Tipo de serviço desejado <span className="text-[#8C6D4F]">*</span>
                  </label>
                  <select
                    id="booking-service"
                    required
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      setErrors((p) => ({ ...p, service: undefined }));
                    }}
                    className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-[#F7F3ED]/60 px-4 py-3 text-sm font-medium text-[#2C241E] transition-colors focus:border-[#7D6044] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                  >
                    {SITE_CONFIG.treatments.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                      <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="booking-name" className="block text-sm font-semibold text-[#2C241E]">
                      Seu nome completo <span className="text-[#8C6D4F]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="Ex.: Maria Clara Souza"
                      className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-[#F7F3ED]/60 px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                        <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className="block text-sm font-semibold text-[#2C241E]">
                      Seu WhatsApp / Telefone <span className="text-[#8C6D4F]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="(32) 99999-9999"
                      className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-[#F7F3ED]/60 px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20 tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                        <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-email" className="block text-sm font-semibold text-[#2C241E]">
                      Seu e-mail <span className="text-[#8C6D4F]">*</span>
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="seunome@email.com"
                      className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-[#F7F3ED]/60 px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                        <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {isPediatric && (
                  <div className="rounded-2xl border border-[#7D6044]/30 bg-[#F7F3ED] p-5 space-y-4">
                    <div className="flex items-center gap-2.5 text-[#6E543B]">
                      <Baby className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-display text-sm font-bold text-[#2C241E]">
                          Dados obrigatórios para Ortopedia Infantil
                        </p>
                        <p className="text-xs text-[#6B5E53]">
                          Informe quem acompanhará a criança e os dados do pequeno paciente.
                        </p>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guardian"
                        className="block text-sm font-semibold text-[#2C241E]"
                      >
                        Nome do responsável que acompanhará <span className="text-[#8C6D4F]">*</span>
                      </label>
                      <input
                        id="booking-guardian"
                        type="text"
                        required
                        value={guardianName}
                        onChange={(e) => {
                          setGuardianName(e.target.value);
                          setErrors((p) => ({ ...p, guardianName: undefined }));
                        }}
                        placeholder="Nome completo do pai, mãe ou responsável"
                        className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-white px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                      />
                      {errors.guardianName && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.guardianName}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-child-name"
                          className="block text-sm font-semibold text-[#2C241E]"
                        >
                          Nome da criança <span className="text-[#8C6D4F]">*</span>
                        </label>
                        <input
                          id="booking-child-name"
                          type="text"
                          required
                          value={childName}
                          onChange={(e) => {
                            setChildName(e.target.value);
                            setErrors((p) => ({ ...p, childName: undefined }));
                          }}
                          placeholder="Nome completo da criança"
                          className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-white px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                        />
                        {errors.childName && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                            <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{errors.childName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-child-age"
                          className="block text-sm font-semibold text-[#2C241E]"
                        >
                          Idade <span className="text-[#8C6D4F]">*</span>
                        </label>
                        <input
                          id="booking-child-age"
                          type="text"
                          required
                          value={childAge}
                          onChange={(e) => {
                            setChildAge(e.target.value);
                            setErrors((p) => ({ ...p, childAge: undefined }));
                          }}
                          placeholder="Ex.: 7 anos"
                          className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-white px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                        />
                        {errors.childAge && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                            <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{errors.childAge}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="booking-period" className="block text-sm font-semibold text-[#2C241E]">
                    Melhor turno para atendimento <span className="text-[#8C6D4F]">*</span>
                  </label>
                  <select
                    id="booking-period"
                    required
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-[#F7F3ED]/60 px-4 py-3 text-sm font-medium text-[#2C241E] focus:border-[#7D6044] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                  >
                    <option value="Manhã (08h30 às 12h00)">Manhã (08h30 às 12h00)</option>
                    <option value="Tarde (13h30 às 19h00)">Tarde (13h30 às 19h00)</option>
                    <option value="Sábado (08h30 às 12h30)">Sábado (08h30 às 12h30)</option>
                    <option value="Qualquer horário disponível">Qualquer horário disponível</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-notes" className="block text-sm font-semibold text-[#2C241E]">
                    {intent === 'agendar'
                      ? 'Conte brevemente o que você gostaria de avaliar'
                      : 'Escreva sua dúvida sobre este serviço'}{' '}
                    <span className="text-[#8C6D4F]">*</span>
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    required
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      setErrors((p) => ({ ...p, notes: undefined }));
                    }}
                    placeholder={
                      intent === 'agendar'
                        ? 'Ex.: Gostaria de avaliar alinhadores invisíveis na próxima semana pela manhã...'
                        : 'Ex.: Gostaria de saber quanto tempo dura o tratamento ou como funciona a avaliação...'
                    }
                    className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-[#F7F3ED]/60 px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                  />
                  {errors.notes && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                      <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.notes}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <MagneticWrap strength={4} className="w-full">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-md transition-colors hover:bg-[#1EB858] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
                    >
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      <span>
                        {intent === 'agendar'
                          ? 'Preparar agendamento no WhatsApp'
                          : 'Enviar dúvida pelo WhatsApp'}
                      </span>
                    </button>
                  </MagneticWrap>
                  <p className="mt-2.5 text-center text-xs text-[#6B5E53]">
                    Todos os campos marcados com <span className="font-semibold">*</span> são
                    obrigatórios · WhatsApp oficial:{' '}
                    <span className="font-semibold text-[#2C241E] tabular-nums">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </span>
                  </p>
                </div>
              </form>
            )}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[24px] border border-[#8C6D4F]/15 bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8C6D4F]">
                    AVALIAÇÃO NO GOOGLE
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-extrabold text-[#2C241E] tabular-nums">
                      {averageRating.toFixed(1)}
                    </span>
                    <span className="text-sm font-medium text-[#6B5E53]">/ 5.0</span>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="mt-1.5 text-xs font-semibold text-[#7D6044] tabular-nums">
                    {totalReviewsCount}+ avaliações no Google
                  </span>
                </div>
              </div>

              <p className="mt-4 border-t border-[#8C6D4F]/12 pt-4 text-xs sm:text-sm leading-relaxed text-[#6B5E53]">
                Reconhecida pelos pacientes em Juiz de Fora pela clareza nas explicações,
                pontualidade e atendimento humano sem pressa.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.contact.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F3ED] px-4 py-2 text-xs font-semibold text-[#6E543B] transition-colors hover:bg-[#7D6044] hover:text-white"
                >
                  <span>Ver depoimentos no Google</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onOpenRatingTab}
                  className="text-xs font-semibold text-[#7D6044] underline underline-offset-4 hover:text-[#614932]"
                >
                  Dar minha nota no site
                </button>
              </div>
            </div>

            <div className="rounded-[24px] bg-[#7D6044] p-6 sm:p-8 text-white shadow-[0_20px_50px_-24px_rgba(44,36,30,0.35)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-base font-bold">
                    {SITE_CONFIG.brand.professionalName}
                  </p>
                  <p className="text-xs text-[#EFE7DC]">{SITE_CONFIG.brand.credential}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#EFE7DC]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">WhatsApp &amp; Telefone</p>
                    <p className="text-white/85 tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EFE7DC]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{SITE_CONFIG.location.buildingName}</p>
                    <p className="text-white/85">
                      {SITE_CONFIG.location.street} · {SITE_CONFIG.location.suite}
                      <br />
                      {SITE_CONFIG.location.districtAndCity}
                    </p>
                    <a
                      href={SITE_CONFIG.location.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#EFE7DC] underline underline-offset-4 hover:text-white"
                    >
                      <span>Abrir no Google Maps</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#EFE7DC]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Horários</p>
                    {SITE_CONFIG.location.hours.map((h, idx) => (
                      <p key={idx} className="text-xs sm:text-sm text-white/85">
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/15 pt-5">
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>{SITE_CONFIG.contact.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
