import { useMemo, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  CircleAlert,
  ExternalLink,
  MessageSquarePlus,
  Star,
  Trash2,
} from 'lucide-react';
import { SITE_CONFIG, type ReviewItem } from '../data/clinicData';
import { MagneticWrap } from './ClinicPrimitives';

export type ReviewsTab = 'depoimentos' | 'avaliar';

interface ReviewsSectionProps {
  reviews: ReviewItem[];
  activeTab: ReviewsTab;
  onTabChange: (tab: ReviewsTab) => void;
  onAddReview: (review: Omit<ReviewItem, 'id' | 'date' | 'source'>) => void;
  onDeleteReview: (id: string) => void;
}

const RATING_LABELS: Record<number, string> = {
  1: '1 estrela — Precisa melhorar',
  2: '2 estrelas — Regular',
  3: '3 estrelas — Bom',
  4: '4 estrelas — Muito bom',
  5: '5 estrelas — Excelente atendimento',
};

export function ReviewsSection({
  reviews,
  activeTab,
  onTabChange,
  onAddReview,
  onDeleteReview,
}: ReviewsSectionProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [author, setAuthor] = useState('');
  const [treatment, setTreatment] = useState(SITE_CONFIG.treatments[0]?.title || 'Alinhadores invisíveis');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<{ author?: string; comment?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const siteReviews = useMemo(() => reviews.filter((r) => r.source === 'site'), [reviews]);

  const { averageScore, totalCount } = useMemo(() => {
    const basePoints = Number(SITE_CONFIG.hero.ratingScore) * SITE_CONFIG.hero.baseCount;
    const sitePoints = siteReviews.reduce((acc, r) => acc + r.rating, 0);
    const total = SITE_CONFIG.hero.baseCount + siteReviews.length;
    return {
      averageScore: (basePoints + sitePoints) / total,
      totalCount: total,
    };
  }, [siteReviews]);

  const visualStars = hoverRating || rating;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { author?: string; comment?: string } = {};

    if (author.trim().length < 2) {
      nextErrors.author = 'Informe seu nome para enviar a avaliação.';
    }
    if (comment.trim().length < 6) {
      nextErrors.comment = 'Escreva um breve comentário sobre seu atendimento.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onAddReview({
      author: author.trim(),
      treatment,
      rating,
      comment: comment.trim(),
    });
    setAuthor('');
    setComment('');
    setRating(5);
    setSubmitted(true);
  };

  return (
    <section
      id="avaliacoes"
      data-bg="#ffffff"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho com Abas e Link Oficial do Google */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8C6D4F]/20 bg-[#F7F3ED] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E543B]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>DEPOIMENTOS &amp; AVALIAÇÕES</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#2C241E] sm:text-4xl">
              Avaliação dos pacientes e{' '}
              <span className="text-[#8C6D4F]">nota no Google</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6B5E53]">
              Veja os depoimentos no Google ou deixe sua própria nota diretamente aqui pelo site.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Abas de depoimentos e avaliação direta"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#8C6D4F]/20 bg-[#F7F3ED] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'depoimentos'}
              onClick={() => onTabChange('depoimentos')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'depoimentos'
                  ? 'bg-[#7D6044] text-white shadow-sm'
                  : 'text-[#2C241E]/75 hover:text-[#7D6044]'
              }`}
            >
              <Star className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Depoimentos &amp; Nota</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'avaliar'}
              onClick={() => {
                setSubmitted(false);
                onTabChange('avaliar');
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'avaliar'
                  ? 'bg-[#7D6044] text-white shadow-sm'
                  : 'text-[#2C241E]/75 hover:text-[#7D6044]'
              }`}
            >
              <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Dar sua nota no site</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Card Lateral da Nota no Google com o link oficial */}
          <div className="rounded-[24px] bg-[#7D6044] p-6 sm:p-8 text-white shadow-[0_20px_50px_-24px_rgba(44,36,30,0.35)] lg:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#EFE7DC]">
              AVALIAÇÃO NO GOOGLE
            </p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-display text-5xl font-extrabold text-white tabular-nums">
                {averageScore.toFixed(1)}
              </span>
              <span className="text-base font-medium text-white/80 tabular-nums">/ 5.0</span>
            </div>

            <div className="mt-3 flex items-center gap-1 text-amber-400" aria-label="5 de 5 estrelas">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="mt-2 text-sm font-semibold text-[#EFE7DC] tabular-nums">
              {totalCount}+ avaliações de pacientes
            </p>
            <p className="mt-4 border-t border-white/15 pt-4 text-xs sm:text-sm leading-relaxed text-white/90">
              Reconhecida pelos pacientes em Juiz de Fora pela clareza nas explicações, pontualidade
              e atendimento humano sem pressa.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <MagneticWrap strength={3} className="w-full">
                <a
                  href={SITE_CONFIG.contact.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#614932] shadow-sm transition-colors hover:bg-[#F7F3ED]"
                >
                  <span>Ver depoimentos e nota no Google</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </MagneticWrap>

              {activeTab !== 'avaliar' && (
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    onTabChange('avaliar');
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Dar minha nota agora</span>
                </button>
              )}
            </div>
          </div>

          {/* Conteúdo da Aba Selecionada */}
          <div className="lg:col-span-8">
            {activeTab === 'depoimentos' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {reviews.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-[22px] border border-[#8C6D4F]/18 bg-[#F7F3ED] p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5 text-amber-500">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <Star
                                key={idx}
                                className={`h-4 w-4 ${
                                  idx < item.rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-[#8C6D4F]/25'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#6E543B]">
                            {item.source === 'google' ? 'Google' : 'Enviado no site'}
                          </span>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-[#2C241E]">
                          “{item.comment}”
                        </p>
                      </div>

                      <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#8C6D4F]/15 pt-4">
                        <div>
                          <p className="font-display text-sm font-bold text-[#2C241E]">
                            {item.author}
                          </p>
                          <p className="mt-0.5 text-xs text-[#6B5E53]">
                            {item.treatment} · {item.date}
                          </p>
                        </div>

                        {item.source === 'site' && (
                          <button
                            type="button"
                            onClick={() => onDeleteReview(item.id)}
                            aria-label={`Remover avaliação de ${item.author}`}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[#6B5E53] hover:bg-white hover:text-[#2C241E]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#8C6D4F]/15 bg-[#F7F3ED]/70 px-5 py-4 text-xs sm:text-sm text-[#5E5247]">
                  <span>Quer conferir todas as avaliações originais ou deixar sua nota?</span>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        onTabChange('avaliar');
                      }}
                      className="font-semibold text-[#7D6044] underline underline-offset-4 hover:text-[#614932]"
                    >
                      Dar sua nota aqui no site
                    </button>
                    <a
                      href={SITE_CONFIG.contact.googleReviewsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#2C241E] underline underline-offset-4 hover:text-[#7D6044]"
                    >
                      <span>Abrir no Google</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              /* Aba para a pessoa dar a nota dela diretamente do site */
              <div className="rounded-[24px] border border-[#8C6D4F]/20 bg-[#F7F3ED] p-6 sm:p-8">
                {submitted ? (
                  <div className="space-y-5 py-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#7D6044] text-white">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-extrabold text-[#2C241E]">
                          Avaliação enviada com sucesso!
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5E5247]">
                          Muito obrigado pelo seu carinho! Sua nota e seu depoimento já foram
                          adicionados nesta página. Se puder, compartilhe também na ficha oficial do
                          Google.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onTabChange('depoimentos')}
                        className="inline-flex items-center justify-center rounded-full bg-[#7D6044] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#614932]"
                      >
                        Ver meu depoimento
                      </button>
                      <a
                        href={SITE_CONFIG.contact.googleReviewsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#8C6D4F]/30 bg-white px-5 py-3 text-sm font-semibold text-[#2C241E] transition-colors hover:border-[#7D6044]"
                      >
                        <span>Avaliar também no Google</span>
                        <ExternalLink className="h-4 w-4 text-[#7D6044]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-[#2C241E]">
                        Deixe sua nota diretamente pelo site
                      </h3>
                      <p className="mt-1 text-sm text-[#5E5247]">
                        Selecione de 1 a 5 estrelas e conte como foi seu atendimento com a{' '}
                        {SITE_CONFIG.brand.professionalName}.
                      </p>
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-[#2C241E]">
                        Sua nota <span className="text-[#8C6D4F]">*</span>
                      </span>
                      <div className="mt-2.5 flex flex-wrap items-center gap-4">
                        <div
                          className="inline-flex items-center gap-1.5 rounded-2xl border border-[#8C6D4F]/25 bg-white px-3 py-2"
                          onMouseLeave={() => setHoverRating(0)}
                        >
                          {[1, 2, 3, 4, 5].map((starValue) => (
                            <button
                              key={starValue}
                              type="button"
                              onMouseEnter={() => setHoverRating(starValue)}
                              onClick={() => setRating(starValue)}
                              aria-label={`Dar nota ${starValue} de 5 estrelas`}
                              aria-pressed={rating === starValue}
                              className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044]"
                            >
                              <Star
                                className={`h-6 w-6 transition-colors ${
                                  starValue <= visualStars
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-[#8C6D4F]/30'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                        <span className="text-sm font-semibold text-[#6E543B] tabular-nums">
                          {RATING_LABELS[visualStars]}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="review-author"
                          className="block text-sm font-semibold text-[#2C241E]"
                        >
                          Seu nome <span className="text-[#8C6D4F]">*</span>
                        </label>
                        <input
                          id="review-author"
                          type="text"
                          value={author}
                          onChange={(e) => {
                            setAuthor(e.target.value);
                            if (errors.author) setErrors((p) => ({ ...p, author: undefined }));
                          }}
                          placeholder="Ex.: Maria Clara Souza"
                          className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-white px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                        />
                        {errors.author && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                            <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{errors.author}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="review-treatment"
                          className="block text-sm font-semibold text-[#2C241E]"
                        >
                          Tratamento realizado
                        </label>
                        <select
                          id="review-treatment"
                          value={treatment}
                          onChange={(e) => setTreatment(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-white px-4 py-3 text-sm font-medium text-[#2C241E] focus:border-[#7D6044] focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                        >
                          {SITE_CONFIG.treatments.map((t) => (
                            <option key={t.id} value={t.title}>
                              {t.title}
                            </option>
                          ))}
                          <option value="Consulta de avaliação">Consulta de avaliação</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="review-comment"
                        className="block text-sm font-semibold text-[#2C241E]"
                      >
                        Seu depoimento <span className="text-[#8C6D4F]">*</span>
                      </label>
                      <textarea
                        id="review-comment"
                        rows={3}
                        value={comment}
                        onChange={(e) => {
                          setComment(e.target.value);
                          if (errors.comment) setErrors((p) => ({ ...p, comment: undefined }));
                        }}
                        placeholder="Conte como foi sua experiência com o atendimento da Dra. Rafaella..."
                        className="mt-2 w-full rounded-xl border border-[#8C6D4F]/30 bg-white px-4 py-3 text-sm text-[#2C241E] placeholder:text-[#8C6D4F]/55 focus:border-[#7D6044] focus:outline-none focus:ring-2 focus:ring-[#7D6044]/20"
                      />
                      {errors.comment && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.comment}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <a
                        href={SITE_CONFIG.contact.googleReviewsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7D6044] underline underline-offset-4 hover:text-[#614932]"
                      >
                        <span>Ver ou avaliar no Google</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <MagneticWrap strength={3}>
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7D6044] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#614932]"
                        >
                          <span>Publicar avaliação</span>
                        </button>
                      </MagneticWrap>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
