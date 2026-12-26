import { useCallback, useEffect, useState } from 'react';
import {
  ArchiveProjectDetail,
  caseStudies,
  i18n,
  Language,
  timelineRows,
} from './data/portfolioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturedWork } from './components/FeaturedWork';
import { ProjectsTimeline } from './components/ProjectsTimeline';
import { Footer } from './components/Footer';
import { ModalPayload, ProjectModal } from './components/ProjectModal';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('portfolio_lang');
    if (saved === 'fa' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideKey, setSlideKey] = useState(0);
  const [modalSource, setModalSource] = useState<
    | { type: 'case-study'; index: number }
    | { type: 'archive'; detail: ArchiveProjectDetail }
    | null
  >(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('portfolio_lang', lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLang(nextLang);
  }, []);

  const handleNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % caseStudies.length);
    setSlideKey((k) => k + 1);
  }, []);

  const handlePrevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
    setSlideKey((k) => k + 1);
  }, []);

  const handleJumpToCaseStudy = useCallback((index: number) => {
    setCurrentSlide(index);
    setSlideKey((k) => k + 1);
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenCaseStudyModal = useCallback(() => {
    setModalSource({ type: 'case-study', index: currentSlide });
  }, [currentSlide]);

  const handleSelectArchive = useCallback((detail: ArchiveProjectDetail) => {
    setModalSource({ type: 'archive', detail });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalSource(null);
  }, []);

  const t = i18n[lang];

  let activeModal: ModalPayload | null = null;
  if (modalSource?.type === 'case-study') {
    const cs = caseStudies[modalSource.index];
    const copy = cs[lang];
    activeModal = {
      eyebrow: `${t.caseStudyLabel} ${cs.num}`,
      title: copy.title,
      summary: copy.summary,
      role: copy.role,
      outcome: copy.metricValue,
      url: cs.url,
      highlights: copy.highlights,
    };
  } else if (modalSource?.type === 'archive') {
    const copy = modalSource.detail[lang];
    activeModal = {
      eyebrow: `${t.archiveProjectLabel} • ${modalSource.detail.year}`,
      title: copy.title,
      summary: copy.summary,
      role: copy.role,
      outcome: copy.outcome,
      url: modalSource.detail.url,
      highlights: copy.highlights,
    };
  }

  return (
    <div className="min-h-screen flex flex-col relative bg-surface text-on-surface">
      {/* Subtle Dark Film Grain Overlay (SVG filter, no data URI) */}
      <svg
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-5"
        aria-hidden="true"
      >
        <filter id="editorial-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#editorial-grain)" />
      </svg>

      <div className="min-h-screen flex flex-col relative z-10">
        <Header lang={lang} t={t} onLanguageChange={handleLanguageChange} />

        <main id="top" className="flex-1">
          <HeroSection t={t} />

          <FeaturedWork
            lang={lang}
            t={t}
            studies={caseStudies}
            currentIndex={currentSlide}
            slideKey={slideKey}
            onPrev={handlePrevSlide}
            onNext={handleNextSlide}
            onOpenModal={handleOpenCaseStudyModal}
          />

          <ProjectsTimeline
            lang={lang}
            t={t}
            rows={timelineRows}
            onSelectCaseStudy={handleJumpToCaseStudy}
            onSelectArchive={handleSelectArchive}
          />

          <Footer t={t} />
        </main>
      </div>

      <ProjectModal project={activeModal} t={t} onClose={handleCloseModal} />
    </div>
  );
}
