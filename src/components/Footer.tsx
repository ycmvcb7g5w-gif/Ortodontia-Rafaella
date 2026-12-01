import { MapPin, Star } from 'lucide-react';
import { buildWhatsappUrl, SITE_CONFIG } from '../data/clinicData';
import { InstagramIcon, MagneticWrap, WhatsAppIcon } from './ClinicPrimitives';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2C241E] py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/12 pb-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#8C6D4F]/70 bg-[#3D332B]">
              <img
                src={SITE_CONFIG.brand.logoPhoto}
                alt={SITE_CONFIG.brand.professionalName}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover scale-110"
              />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-white">
                {SITE_CONFIG.brand.professionalName}
              </p>
              <p className="mt-0.5 max-w-md text-xs sm:text-sm text-white/75">
                {SITE_CONFIG.brand.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.contact.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>Avaliações no Google</span>
            </a>

            <a
              href={SITE_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <MapPin className="h-3.5 w-3.5 text-[#EFE7DC]" aria-hidden="true" />
              <span>Edifício Rossi · Google Maps</span>
            </a>

            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#EFE7DC]" />
              <span>{SITE_CONFIG.contact.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.brand.professionalName}. Todos os direitos reservados.
          </p>
          <p>{SITE_CONFIG.location.fullAddress}</p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      <MagneticWrap strength={3}>
        <a
          href={SITE_CONFIG.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${SITE_CONFIG.contact.instagramHandle}`}
          title={`Instagram ${SITE_CONFIG.contact.instagramHandle}`}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8C6D4F]/25 bg-white/95 text-[#7D6044] shadow-[0_10px_25px_-8px_rgba(44,36,30,0.22)] backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#7D6044] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044]"
        >
          <InstagramIcon className="h-5 w-5" />
        </a>
      </MagneticWrap>

      <MagneticWrap strength={4}>
        <a
          href={buildWhatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contato pelo WhatsApp"
          title="Agendar pelo WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-8px_rgba(37,211,102,0.5)] transition-all duration-200 hover:bg-[#1EB858] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </MagneticWrap>
    </div>
  );
}
