import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { CustomCursor, useReducedMotion } from './components/ClinicPrimitives';
import { FloatingActions, Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationSection, type LocationTab } from './components/LocationSection';
import { ReviewsSection, type ReviewsTab } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { SpecialtySection } from './components/SpecialtySection';
import { TopBar } from './components/TopBar';
import { INITIAL_REVIEWS, SITE_CONFIG, type ReviewItem } from './data/clinicData';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'dra_rafaella_site_reviews_v1';

function loadStoredReviews(): ReviewItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ReviewItem =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.author === 'string' &&
        typeof item.rating === 'number' &&
        typeof item.comment === 'string'
    );
  } catch {
    return [];
  }
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [locationTab, setLocationTab] = useState<LocationTab>('endereco');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [reviewsTab, setReviewsTab] = useState<ReviewsTab>('depoimentos');
  const [siteReviews, setSiteReviews] = useState<ReviewItem[]>(() => loadStoredReviews());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(siteReviews));
    } catch {
      // Ignore storage errors cleanly
    }
  }, [siteReviews]);

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('section[data-bg]').forEach((section) => {
        const bg = section.getAttribute('data-bg');
        if (!bg) return;
        ScrollTrigger.create({
          trigger: section,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            gsap.to(root, {
              backgroundColor: bg,
              duration: 0.45,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
          onEnterBack: () => {
            gsap.to(root, {
              backgroundColor: bg,
              duration: 0.45,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  const allReviews = useMemo(() => [...siteReviews, ...INITIAL_REVIEWS], [siteReviews]);

  const { averageRating, totalReviewsCount } = useMemo(() => {
    const basePoints = Number(SITE_CONFIG.hero.ratingScore) * SITE_CONFIG.hero.baseCount;
    const sitePoints = siteReviews.reduce((acc, r) => acc + r.rating, 0);
    const total = SITE_CONFIG.hero.baseCount + siteReviews.length;
    return {
      averageRating: (basePoints + sitePoints) / total,
      totalReviewsCount: total,
    };
  }, [siteReviews]);

  const handleAddReview = (newReview: Omit<ReviewItem, 'id' | 'date' | 'source'>) => {
    const monthYear = new Intl.DateTimeFormat('pt-BR', {
      month: 'long',
      year: 'numeric',
    }).format(new Date());
    const formattedDate = monthYear.charAt(0).toUpperCase() + monthYear.slice(1);

    setSiteReviews((prev) => [
      {
        ...newReview,
        id: `site-${Date.now()}`,
        date: formattedDate,
        source: 'site',
      },
      ...prev,
    ]);
  };

  const handleDeleteReview = (id: string) => {
    setSiteReviews((prev) => prev.filter((item) => item.id !== id));
  };

  const handleOpenRatingTab = () => {
    setReviewsTab('avaliar');
    const el = document.getElementById('avaliacoes');
    if (el) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#2C241E]">
      <CustomCursor />
      <TopBar onSelectLocationTab={() => setLocationTab('endereco')} />

      <main>
        <HeroSection averageRating={averageRating} totalReviewsCount={totalReviewsCount} />
        <SpecialtySection />
        <ServicesSection onSelectServiceForBooking={(title) => setPreselectedService(title)} />
        <AboutSection />
        <ReviewsSection
          reviews={allReviews}
          activeTab={reviewsTab}
          onTabChange={setReviewsTab}
          onAddReview={handleAddReview}
          onDeleteReview={handleDeleteReview}
        />
        <BookingSection
          preselectedService={preselectedService}
          averageRating={averageRating}
          totalReviewsCount={totalReviewsCount}
          onOpenRatingTab={handleOpenRatingTab}
        />
        <LocationSection activeTab={locationTab} onTabChange={setLocationTab} />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
