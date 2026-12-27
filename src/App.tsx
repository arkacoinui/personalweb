import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  ArchiveProjectDetail,
  caseStudies,
  i18n,
  Language,
  SkillId,
  timelineRows,
} from './data/portfolioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BioSkillsSection } from './components/BioSkillsSection';
import { FeaturedWork } from './components/FeaturedWork';
import { ProjectsTimeline } from './components/ProjectsTimeline';
import { Footer } from './components/Footer';
import { ModalPayload, ProjectModal } from './components/ProjectModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { CustomCursor } from './components/CustomCursor';
import { useSmoothScroll } from './hooks/useSmoothScroll';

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
  const [selectedSkillId, setSelectedSkillId] = useState<SkillId | null>(null);
  const [modalSource, setModalSource] = useState<
    | { type: 'case-study'; index: number }
    | { type: 'archive'; detail: ArchiveProjectDetail }
    | null
  >(null);

  useSmoothScroll(Boolean(modalSource));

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

  const handleOpenCaseStudy = useCallback((index: number) => {
    setModalSource({ type: 'case-study', index });
  }, []);

  const handleTimelineCaseStudy = useCallback((index: number) => {
    const cs = caseStudies[index];
    const target = document.getElementById(`case-study-${cs.id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setModalSource({ type: 'case-study', index });
  }, []);

  const handleSelectArchive = useCallback((detail: ArchiveProjectDetail) => {
    setModalSource({ type: 'archive', detail });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalSource(null);
  }, []);

  const t = i18n[lang];
  const isFa = lang === 'fa';

  let activeModal: ModalPayload | null = null;
  if (modalSource?.type === 'case-study') {
    const cs = caseStudies[modalSource.index];
    const copy = cs[lang];
    activeModal = {
      eyebrow: `${t.caseStudyLabel} ${isFa ? cs.numFa : cs.num}`,
      title: copy.headlineBold.replace(/\s*[:—]\s*$/, ''),
      summary: copy.summary,
      role: copy.role,
      outcome: copy.metricValue,
      url: cs.url,
      liveUrl: cs.liveUrl,
      highlights: copy.highlights,
    };
  } else if (modalSource?.type === 'archive') {
    const copy = modalSource.detail[lang];
    activeModal = {
      eyebrow: `${t.archiveProjectLabel} · ${isFa ? modalSource.detail.yearFa : modalSource.detail.year}`,
      title: copy.title,
      summary: copy.summary,
      role: copy.role,
      outcome: copy.outcome,
      url: modalSource.detail.url,
      liveUrl: modalSource.detail.liveUrl,
      highlights: copy.highlights,
    };
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-cream text-ink">
        <ScrollProgressBar />
        <CustomCursor lang={lang} />

        <Header lang={lang} t={t} onLanguageChange={handleLanguageChange} />

        <main className="flex-1">
          <HeroSection lang={lang} t={t} />

          <BioSkillsSection
            lang={lang}
            t={t}
            selectedSkillId={selectedSkillId}
            onSelectSkill={setSelectedSkillId}
          />

          <FeaturedWork
            lang={lang}
            t={t}
            studies={caseStudies}
            selectedSkillId={selectedSkillId}
            onClearSkill={() => setSelectedSkillId(null)}
            onOpenCaseStudy={handleOpenCaseStudy}
          />

          <ProjectsTimeline
            lang={lang}
            t={t}
            rows={timelineRows}
            onSelectCaseStudy={handleTimelineCaseStudy}
            onSelectArchive={handleSelectArchive}
          />

          <Footer lang={lang} t={t} />
        </main>

        <ProjectModal project={activeModal} t={t} onClose={handleCloseModal} />
      </div>
    </MotionConfig>
  );
}
