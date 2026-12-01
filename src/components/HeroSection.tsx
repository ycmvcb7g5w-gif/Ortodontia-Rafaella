import { useState } from 'react';
import { ArrowDownRight, Award, MapPin, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { SITE_CONFIG } from '../data/clinicData';
import { InstagramIcon, MagneticWrap } from './ClinicPrimitives';

interface HeroSectionProps {
  averageRating: number;
  totalReviewsCount: number;
}

export function HeroSection({ averageRating, totalReviewsCount }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="topo"
      data-bg="#ffffff"
      className="relative overflow-hidden bg-white pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={SITE_CONFIG.brand.heroBgPhoto}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[center_35%] opacity-[0.38]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/75 to-[#F7F3ED]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-white/95" />
      </div>

      <div
        aria-hidden="true"
        className="hero-diagonal-panel pointer-events-none absolute inset-y-0 right-0 hidden w-[45%] bg-[#EFE7DC]/55 backdrop-blur-[1px] lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 lg:pr-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8C6D4F]/30 bg-white/95 px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#6E543B] shadow-2xs">
              <span>{SITE_CONFIG.hero.badge}</span>
            </div>

            <p className="mt-4 font-display text-sm sm:text-base font-extrabold tracking-[0.08em] uppercase text-[#7D6044]">
              {SITE_CONFIG.brand.heroDisplayTitle}
            </p>

            <h1 className="mt-2 font-display text-[36px] leading-[1.08] font-extrabold tracking-tight text-[#2C241E] sm:text-[44px] lg:text-[52px]">
              {SITE_CONFIG.hero.headlinePart1}{' '}
              <span className="text-[#8C6D4F] block sm:inline">
                {SITE_CONFIG.hero.headlineHighlight}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4F443A] sm:text-[17px]">
              {SITE_CONFIG.hero.subtitlePrefix}
              <strong className="font-semibold text-[#2C241E]">
                {SITE_CONFIG.hero.subtitleBold1}
              </strong>
              {SITE_CONFIG.hero.subtitleMiddle}
              <strong className="font-semibold text-[#2C241E]">
                {SITE_CONFIG.hero.subtitleBold2}
              </strong>
              {SITE_CONFIG.hero.subtitleSuffix}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <MagneticWrap strength={4}>
                <a
                  href="#agendamento"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7D6044] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#614932] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044] focus-visible:ring-offset-2"
                >
                  <span>{SITE_CONFIG.hero.primaryCta}</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </MagneticWrap>

              <MagneticWrap strength={3}>
                <a
                  href="#tratamentos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8C6D4F]/35 bg-white/95 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#2C241E] transition-colors duration-200 hover:border-[#7D6044] hover:bg-[#F7F3ED] hover:text-[#6E543B] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6D4F] focus-visible:ring-offset-2"
                >
                  <span>{SITE_CONFIG.hero.secondaryCta}</span>
                </a>
              </MagneticWrap>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#8C6D4F]/25 pt-6 text-sm text-[#4F443A]">
              <a
                href={SITE_CONFIG.contact.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 border border-[#8C6D4F]/15 shadow-2xs transition-colors hover:border-[#8C6D4F]/45"
                title="Ver avaliações e nota no Google"
              >
                <div className="flex items-center text-amber-500" aria-label="Avaliação 5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-[#2C241E] tabular-nums">
                  {averageRating.toFixed(1)}
                </span>
                <span className="text-xs font-medium text-[#5E5247]">
                  · {totalReviewsCount}+ avaliações no Google
                </span>
              </a>

              <div className="flex items-center gap-1.5 font-medium text-[#2C241E]">
                <ShieldCheck className="h-4 w-4 text-[#8C6D4F]" aria-hidden="true" />
                <span>{SITE_CONFIG.brand.credential}</span>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="hero-diagonal-panel absolute -inset-4 rounded-[28px] bg-[#EFE7DC]/75 lg:hidden"
            />
            <div className="relative mx-auto max-w-[460px] lg:ml-auto lg:mr-4">
              <div
                data-cursor="VER"
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[26px] border-4 border-white bg-[#2C241E] shadow-[0_24px_60px_-24px_rgba(44,36,30,0.28)]"
              >
                {imgError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#EFE7DC] p-6 text-center">
                    <span className="font-display text-3xl font-extrabold text-[#7D6044]">RA</span>
                  </div>
                ) : (
                  <img
                    src={SITE_CONFIG.brand.aboutMainPhoto}
                    alt={`${SITE_CONFIG.brand.professionalName} — Cirurgiã-Dentista em Juiz de Fora`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                )}

                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#6E543B] shadow-sm transition-transform duration-200 hover:scale-105 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6044] focus-visible:ring-offset-2"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#7D6044]" />
                  <span>Instagram</span>
                </a>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-[18px] border border-[#8C6D4F]/18 bg-white px-4 py-3 shadow-[0_14px_34px_-14px_rgba(44,36,30,0.22)]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F3ED] text-[#7D6044]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold text-[#2C241E]">
                      {SITE_CONFIG.hero.floatingCardTop.title}
                    </p>
                    <p className="text-[11px] leading-snug text-[#6B5E53]">
                      {SITE_CONFIG.hero.floatingCardTop.subtitle}
                    </p>
                  </div>
                </div>

                <a
                  href="#localizacao"
                  className="flex items-center gap-3 rounded-[18px] border border-[#8C6D4F]/20 bg-white px-4 py-3 shadow-[0_14px_34px_-14px_rgba(44,36,30,0.22)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#8C6D4F]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F3ED] text-[#7D6044]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold text-[#2C241E]">
                      {SITE_CONFIG.hero.floatingCardBottom.title}
                    </p>
                    <p className="text-[11px] leading-snug text-[#6B5E53]">
                      {SITE_CONFIG.hero.floatingCardBottom.subtitle}
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-3 overflow-hidden rounded-[20px] border border-[#8C6D4F]/15 bg-white p-2.5 shadow-[0_14px_34px_-14px_rgba(44,36,30,0.22)]">
                <div className="grid grid-cols-12 items-center gap-3">
                  <div className="col-span-5 overflow-hidden rounded-[14px] bg-[#EFE7DC]">
                    <img
                      src={SITE_CONFIG.brand.aboutStudyPhoto}
                      alt="Dra. Rafaella Albuquerque estudando e planejando casos ortodônticos com modelo dental"
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] h-full w-full object-cover"
                    />
                  </div>
                  <div className="col-span-7 pr-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase text-[#8C6D4F]">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      <span>Propósito &amp; Estudo</span>
                    </span>
                    <p className="mt-1 font-display text-xs sm:text-sm font-bold text-[#2C241E]">
                      Rafaella Albuquerque Ortodontia
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#6B5E53]">
                      Cada caso é estudado em detalhes para entregar um tratamento real e
                      personalizado.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
