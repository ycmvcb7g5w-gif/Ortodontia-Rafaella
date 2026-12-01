import { useEffect, useState } from 'react';
import {
  Building2,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  X,
  ZoomIn,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/clinicData';
import { MagneticWrap } from './ClinicPrimitives';

export type LocationTab = 'endereco' | 'fotos' | 'horarios';

interface LocationSectionProps {
  activeTab: LocationTab;
  onTabChange: (tab: LocationTab) => void;
}

export function LocationSection({ activeTab, onTabChange }: LocationSectionProps) {
  const [copied, setCopied] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const photos = SITE_CONFIG.location.officePhotos;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.location.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % photos.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, photos.length]);

  const activePhoto = lightboxIdx === null ? null : photos[lightboxIdx] ?? null;

  return (
    <section
      id="localizacao"
      data-bg="#ffffff"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8C6D4F]/20 bg-[#F7F3ED] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E543B]">
              <MapPin className="h-3.5 w-3.5 text-[#8C6D4F]" aria-hidden="true" />
              <span>{SITE_CONFIG.location.badge}</span>
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#2C241E] sm:text-4xl">
              Conheça o consultório no{' '}
              <span className="text-[#8C6D4F]">Edifício Rossi</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6B5E53]">
              Atendimento no coração de Juiz de Fora:{' '}
              <strong className="text-[#2C241E]">{SITE_CONFIG.location.street}</strong>,{' '}
              {SITE_CONFIG.location.suite} — {SITE_CONFIG.location.buildingName}.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Abas de localização e estrutura do consultório"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#8C6D4F]/20 bg-[#F7F3ED] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'endereco'}
              onClick={() => onTabChange('endereco')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'endereco'
                  ? 'bg-[#7D6044] text-white shadow-sm'
                  : 'text-[#2C241E]/75 hover:text-[#7D6044]'
              }`}
            >
              <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Endereço &amp; Mapa</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'fotos'}
              onClick={() => onTabChange('fotos')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'fotos'
                  ? 'bg-[#7D6044] text-white shadow-sm'
                  : 'text-[#2C241E]/75 hover:text-[#7D6044]'
              }`}
            >
              <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Fotos do Consultório</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'horarios'}
              onClick={() => onTabChange('horarios')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'horarios'
                  ? 'bg-[#7D6044] text-white shadow-sm'
                  : 'text-[#2C241E]/75 hover:text-[#7D6044]'
              }`}
            >
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Horários &amp; Acesso</span>
            </button>
          </div>
        </div>

        <div className="mt-10">
          {activeTab === 'endereco' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                <div className="flex flex-col justify-between rounded-[24px] border border-[#8C6D4F]/18 bg-[#F7F3ED] p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#7D6044] text-white">
                        <Building2 className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold tracking-wider uppercase text-[#8C6D4F]">
                          {SITE_CONFIG.location.buildingName}
                        </p>
                        <h3 className="font-display text-xl font-bold text-[#2C241E]">
                          {SITE_CONFIG.location.street}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-base font-medium text-[#2C241E]">
                      {SITE_CONFIG.location.suite} · {SITE_CONFIG.location.districtAndCity}
                    </p>

                    <div className="mt-6 space-y-4 border-t border-[#8C6D4F]/18 pt-6">
                      {SITE_CONFIG.location.directionsHighlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#7D6044] shadow-2xs">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-[#2C241E]">{item.title}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#6B5E53]">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3">
                    <MagneticWrap strength={3} className="w-full">
                      <a
                        href={SITE_CONFIG.location.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7D6044] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#614932]"
                      >
                        <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Abrir localização no Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </MagneticWrap>

                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#8C6D4F]/30 bg-white px-4 py-2.5 text-xs font-semibold text-[#2C241E] transition-colors hover:border-[#7D6044] hover:text-[#7D6044]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Endereço copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#8C6D4F]" />
                          <span>Copiar endereço completo</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col overflow-hidden rounded-[24px] border border-[#8C6D4F]/18 bg-[#F7F3ED] lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-[#8C6D4F]/15 bg-white px-6 py-4">
                    <div>
                      <p className="font-display text-sm font-bold text-[#2C241E]">
                        Mapa interativo · Av. Barão do Rio Branco, 1871
                      </p>
                      <p className="text-xs text-[#6B5E53]">
                        Edifício Rossi · Sala 1206 (12º andar) — Centro, Juiz de Fora
                      </p>
                    </div>
                    <a
                      href={SITE_CONFIG.location.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F3ED] px-3.5 py-1.5 text-xs font-semibold text-[#7D6044] hover:bg-[#7D6044] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>Ver no Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="relative min-h-[360px] flex-1 bg-[#EFE7DC]">
                    <iframe
                      title="Mapa do consultório Dra. Rafaella Albuquerque - Edifício Rossi, Av. Barão do Rio Branco 1871"
                      src={SITE_CONFIG.location.googleMapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full min-h-[360px] border-0"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[#2C241E]">
                    Ambientes e fachada do prédio
                  </h3>
                  <button
                    type="button"
                    onClick={() => onTabChange('fotos')}
                    className="text-xs font-semibold text-[#7D6044] hover:underline"
                  >
                    Ver descrição detalhada dos espaços →
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {photos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      data-cursor="VER"
                      onClick={() => setLightboxIdx(idx)}
                      className="group relative overflow-hidden rounded-[20px] border border-[#8C6D4F]/15 bg-[#F7F3ED] text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6D4F]"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden">
                        <img
                          src={photo.image}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#2C241E]/85 via-[#2C241E]/35 to-transparent"
                        />
                        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#2C241E] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <ZoomIn className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="absolute inset-x-4 bottom-4 text-white">
                          <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#EFE7DC]">
                            {photo.subtitle}
                          </p>
                          <p className="mt-0.5 font-display text-sm font-bold leading-snug">
                            {photo.title}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fotos' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {photos.map((photo, idx) => (
                <article
                  key={photo.id}
                  onClick={() => setLightboxIdx(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIdx(idx);
                    }
                  }}
                  data-cursor="VER"
                  className="group grid cursor-pointer grid-cols-1 overflow-hidden rounded-[22px] border border-[#8C6D4F]/15 bg-[#F7F3ED] transition-shadow hover:shadow-lg sm:grid-cols-12"
                >
                  <div className="relative aspect-[4/3] sm:aspect-auto sm:col-span-6 overflow-hidden bg-[#EFE7DC]">
                    <img
                      src={photo.image}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full min-h-[240px] object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-6">
                    <div>
                      <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8C6D4F]">
                        {photo.subtitle}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-bold text-[#2C241E]">
                        {photo.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#6B5E53]">
                        {photo.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7D6044]">
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ampliar imagem</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'horarios' && (
            <div className="grid grid-cols-1 gap-6 rounded-[24px] border border-[#8C6D4F]/15 bg-[#F7F3ED] p-6 sm:p-8 lg:grid-cols-12">
              <div className="rounded-2xl border border-[#8C6D4F]/12 bg-white p-6 lg:col-span-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F3ED] text-[#7D6044]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#2C241E]">
                    Horários de Atendimento
                  </h3>
                </div>
                <div className="mt-5 space-y-3">
                  {SITE_CONFIG.location.hours.map((h, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-4 border-b border-[#8C6D4F]/12 pb-3 last:border-none last:pb-0 text-sm"
                    >
                      <span className="font-medium text-[#2C241E]">{h.days}</span>
                      <span className="font-semibold text-[#7D6044] tabular-nums">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-[#7D6044] p-6 text-white lg:col-span-6">
                <div>
                  <h3 className="font-display text-xl font-bold">Como chegar ao Edifício Rossi</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Ao chegar à Av. Barão do Rio Branco, nº 1871, identifique-se na portaria
                    informando visita à <strong>Sala 1206 (12º andar)</strong>. Caso prefira, abra a
                    rota diretamente no Google Maps.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#614932] hover:bg-[#F7F3ED] transition-colors"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Abrir no Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {activePhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C241E]/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex items-center justify-center bg-[#1E1814]">
              <img
                src={activePhoto.image}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Fechar foto"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#2C241E] shadow-md hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)}
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#2C241E] shadow-md hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
                aria-label="Próxima foto"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#2C241E] shadow-md hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-2 bg-white px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8C6D4F]">
                  {activePhoto.subtitle}
                </p>
                <h4 className="font-display text-base font-bold text-[#2C241E]">
                  {activePhoto.title}
                </h4>
                <p className="text-xs text-[#6B5E53]">{activePhoto.description}</p>
              </div>
              <span className="text-xs font-semibold text-[#8C6D4F] tabular-nums shrink-0">
                {lightboxIdx + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
