import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Clock, Heart, Layers, Scan, Shield, Smile, Sparkles, X } from 'lucide-react';
import { SITE_CONFIG, type TreatmentItem } from '../data/clinicData';
import { MagneticWrap, useReducedMotion } from './ClinicPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

function ServiceIcon({
  name,
  highlighted,
}: {
  name: TreatmentItem['iconName'];
  highlighted?: boolean;
}) {
  const cls = highlighted ? 'h-4 w-4 text-white' : 'h-4 w-4 text-[#7D6044]';
  switch (name) {
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'smile':
      return <Smile className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'scan':
      return <Scan className={cls} aria-hidden="true" />;
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    case 'heart':
      return <Heart className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentItem | null>(null);
  const [isDesktopScroll, setIsDesktopScroll] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktopScroll(!reduced && window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [reduced]);

  useEffect(() => {
    if (!isDesktopScroll) return;
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const ctx = gsap.context(() => {
      const getDist = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      if (getDist() <= 0) return;

      gsap.to(track, {
        x: () => -getDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.75,
          start: 'top top+=76',
          end: () => `+=${getDist() + 180}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [isDesktopScroll]);

  useEffect(() => {
    if (!selectedTreatment) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedTreatment(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedTreatment]);

  const handleBookFromModal = (title: string) => {
    setSelectedTreatment(null);
    onSelectServiceForBooking(title);
    const el = document.getElementById('agendamento');
    if (el) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="tratamentos"
      ref={sectionRef}
      data-bg="#ffffff"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#8C6D4F]/20 bg-[#F7F3ED] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E543B]">
            {SITE_CONFIG.treatmentsSection.badge}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#2C241E] sm:text-4xl">
            {SITE_CONFIG.treatmentsSection.title}
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#6B5E53]">
            {SITE_CONFIG.treatmentsSection.subtitle}
          </p>
          {isDesktopScroll && (
            <p className="mt-2.5 text-xs font-medium text-[#8C6D4F]">
              Role para percorrer os 6 serviços ou clique em um cartão para ampliar e agendar
            </p>
          )}
        </div>

        <div ref={viewportRef} className="mt-10 overflow-hidden lg:py-3">
          <div
            ref={trackRef}
            className={
              isDesktopScroll
                ? 'flex items-stretch gap-6 will-change-transform'
                : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
            }
          >
            {SITE_CONFIG.treatments.map((item) => {
              const isHighlighted = Boolean(item.highlight);
              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedTreatment(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedTreatment(item);
                    }
                  }}
                  data-cursor="VER"
                  className={`group flex flex-col justify-between overflow-hidden rounded-[22px] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6D4F] ${
                    isDesktopScroll ? 'w-[375px] xl:w-[395px] shrink-0' : ''
                  } ${
                    isHighlighted
                      ? 'bg-[#7D6044] text-white shadow-[0_20px_45px_-20px_rgba(44,36,30,0.35)] hover:-translate-y-1'
                      : 'border border-[#8C6D4F]/15 bg-[#F7F3ED] text-[#2C241E] hover:border-[#8C6D4F]/40 hover:bg-white hover:shadow-[0_14px_34px_-18px_rgba(44,36,30,0.16)]'
                  }`}
                >
                  <div>
                    <div
                      className={`relative w-full overflow-hidden ${
                        item.isBeforeAfter ? 'aspect-[4/4.2] bg-[#1E1814] p-2' : 'aspect-[4/4.2] bg-[#EFE7DC]'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                          item.isBeforeAfter ? 'rounded-[14px] object-contain' : 'object-cover object-center'
                        }`}
                      />
                      {item.isBeforeAfter && (
                        <span className="absolute right-4 top-4 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] uppercase text-[#6E543B] shadow-sm">
                          Antes &amp; Depois
                        </span>
                      )}
                      {item.isPediatric && (
                        <span className="absolute left-4 top-4 rounded-full bg-[#EFE7DC]/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] uppercase text-[#6E543B] shadow-sm">
                          Atendimento Infantil
                        </span>
                      )}

                      <div className="absolute left-4 bottom-4 flex items-center gap-2">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-sm backdrop-blur-sm ${
                            isHighlighted ? 'bg-[#7D6044]/95 text-white' : 'bg-white/95 text-[#7D6044]'
                          }`}
                        >
                          <ServiceIcon name={item.iconName} highlighted={isHighlighted} />
                        </span>
                        {isHighlighted && (
                          <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold tracking-[0.12em] uppercase text-[#6E543B] shadow-sm">
                            Destaque
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6 pb-4">
                      <h3
                        className={`font-display text-lg font-bold leading-snug ${
                          isHighlighted ? 'text-white' : 'text-[#2C241E]'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isHighlighted ? 'text-white/90' : 'text-[#6B5E53]'
                        }`}
                      >
                        {item.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="mx-6 mb-6 flex items-center justify-between border-t border-current/12 pt-4 text-sm font-semibold">
                    <span
                      className={`inline-flex items-center gap-1.5 transition-transform duration-200 group-hover:translate-x-1 ${
                        isHighlighted ? 'text-white' : 'text-[#7D6044]'
                      }`}
                    >
                      <span>{isHighlighted ? 'Saiba mais' : 'Ver e agendar'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className={`text-xs font-normal ${isHighlighted ? 'text-white/80' : 'text-[#6B5E53]'}`}>
                      {item.duration}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {selectedTreatment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C241E]/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedTreatment(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
        >
          <div
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[24px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#1E1814]">
              <img
                src={selectedTreatment.image}
                alt={selectedTreatment.imageAlt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[50vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedTreatment(null)}
                aria-label="Fechar detalhes do tratamento"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#2C241E] shadow-md hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
              {selectedTreatment.isBeforeAfter && (
                <span className="absolute left-4 bottom-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6E543B]">
                  Caso real · {SITE_CONFIG.brand.credential}
                </span>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <h3 id="treatment-modal-title" className="font-display text-2xl font-extrabold text-[#2C241E]">
                {selectedTreatment.title}
              </h3>
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#7D6044]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{selectedTreatment.duration}</span>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#6B5E53]">
                {selectedTreatment.fullDesc}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#8C6D4F]/15 pt-5">
                {selectedTreatment.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#2C241E]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F7F3ED] text-[#7D6044]">
                      <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticWrap strength={3} className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => handleBookFromModal(selectedTreatment.title)}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#7D6044] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#614932]"
                  >
                    <span>Agendar ou tirar dúvida</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </MagneticWrap>
                <button
                  type="button"
                  onClick={() => setSelectedTreatment(null)}
                  className="inline-flex items-center justify-center rounded-full border border-[#8C6D4F]/25 px-5 py-3 text-sm font-medium text-[#2C241E] hover:bg-[#F7F3ED]"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
