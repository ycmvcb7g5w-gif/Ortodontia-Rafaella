import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/clinicData';
import { MagneticWrap } from './ClinicPrimitives';

export function SpecialtySection() {
  return (
    <section id="especialidade" data-bg="#7D6044" className="relative overflow-hidden bg-white">
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-[#7D6044] px-6 py-16 text-white sm:px-12 lg:px-16 xl:px-24 lg:py-24">
          <div className="mx-auto w-full max-w-xl lg:mx-0">
            <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-xs">
              {SITE_CONFIG.specialty.badge}
            </span>

            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              {SITE_CONFIG.specialty.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-white/90 sm:text-[17px]">
              {SITE_CONFIG.specialty.description}
            </p>

            <ul className="mt-8 space-y-4">
              {SITE_CONFIG.specialty.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-white">
                    <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed text-white/95">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <MagneticWrap strength={4}>
                <a
                  href="#agendamento"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#614932] shadow-md transition-colors duration-200 hover:bg-[#F7F3ED] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#7D6044]"
                >
                  <span>{SITE_CONFIG.specialty.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </MagneticWrap>
            </div>
          </div>
        </div>

        <div
          data-cursor="EXPLORAR"
          className="relative flex min-h-[440px] items-center justify-center overflow-hidden bg-[#F7F3ED] p-6 sm:p-10 lg:min-h-full lg:p-14"
        >
          <div className="relative z-10 w-full max-w-xl">
            <div className="overflow-hidden rounded-[24px] border border-[#8C6D4F]/20 bg-white p-3 shadow-[0_24px_60px_-24px_rgba(44,36,30,0.18)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#EFE7DC]">
                <img
                  src={SITE_CONFIG.brand.specialtyPhoto}
                  alt="Dra. Rafaella Albuquerque apresentando planejamento com alinhadores transparentes Invisalign no consultório"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2C241E]/85 via-[#2C241E]/35 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <p className="font-display text-sm font-bold">
                      Planejamento Digital &amp; Ortodontia
                    </p>
                    <p className="text-xs text-white/85">Edifício Rossi · Sala 1206 — Juiz de Fora</p>
                  </div>
                  <a
                    href="#tratamentos"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#6E543B] shadow-sm transition-transform duration-200 hover:scale-105 whitespace-nowrap shrink-0"
                  >
                    <span>Ver serviços</span>
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 px-2 pt-3 pb-1 text-xs text-[#6B5E53]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#2C241E]">
                  <Sparkles className="h-3.5 w-3.5 text-[#8C6D4F]" aria-hidden="true" />
                  Explicação clara de cada etapa antes de iniciar
                </span>
                <span className="font-semibold text-[#7D6044] whitespace-nowrap">CRO/MG 55653</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
