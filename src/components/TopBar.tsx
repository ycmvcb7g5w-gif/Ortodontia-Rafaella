import { useState } from 'react';
import { Calendar, MapPin, Menu, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/clinicData';
import { InstagramIcon, MagneticWrap } from './ClinicPrimitives';

interface TopBarProps {
  onSelectLocationTab: () => void;
}

export function TopBar({ onSelectLocationTab }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href === '#localizacao') {
      onSelectLocationTab();
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#8C6D4F]/15 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 lg:h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#topo"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6D4F] rounded-full pr-2"
        >
          <div className="relative h-10 w-10 lg:h-12 lg:w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#8C6D4F]/30 bg-[#F7F3ED] transition-transform duration-200 group-hover:scale-105">
            <img
              src={SITE_CONFIG.brand.logoPhoto}
              alt={SITE_CONFIG.brand.professionalName}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover scale-110"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm sm:text-base lg:text-[17px] font-bold tracking-tight text-[#2C241E] whitespace-nowrap">
              {SITE_CONFIG.brand.professionalName}
            </span>
            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#8C6D4F] whitespace-nowrap">
              {SITE_CONFIG.brand.specialtySubtitle}
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#2C241E]/80"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNavClick(link.href)}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#7D6044] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#8C6D4F] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6D4F] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <a
            href={`tel:+${SITE_CONFIG.contact.whatsappNumber}`}
            className="hidden xl:inline-flex items-center gap-2 text-sm font-medium text-[#2C241E] hover:text-[#7D6044] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="h-4 w-4 text-[#8C6D4F]" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>

          <MagneticWrap strength={3}>
            <a
              href="#agendamento"
              className="inline-flex items-center gap-2 rounded-full bg-[#7D6044] px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#614932] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044] focus-visible:ring-offset-2"
            >
              <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Agendar</span>
            </a>
          </MagneticWrap>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#8C6D4F]/20 text-[#2C241E] hover:bg-[#F7F3ED] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6D4F]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#8C6D4F]/15 bg-white px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-[#2C241E] hover:bg-[#F7F3ED] hover:text-[#7D6044] transition-colors"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#8C6D4F]/15 pt-4">
            <a
              href={SITE_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8C6D4F]/30 bg-[#F7F3ED] px-4 py-2.5 text-sm font-medium text-[#6E543B]"
            >
              <MapPin className="h-4 w-4" />
              <span>Abrir localização no Google Maps</span>
            </a>
            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2C241E]/15 px-4 py-2.5 text-sm font-medium text-[#2C241E]"
            >
              <InstagramIcon className="h-4 w-4 text-[#8C6D4F]" />
              <span>{SITE_CONFIG.contact.instagramHandle}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
