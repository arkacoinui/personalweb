import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { CaseStudy, Language, SkillId, TranslationDict } from '../data/portfolioData';
import { CaseStudyMockup } from './CaseStudyMockups';
import { soundEngine } from '../utils/soundEngine';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FeaturedWorkProps {
  lang: Language;
  t: TranslationDict;
  studies: CaseStudy[];
  selectedSkillId: SkillId | null;
  onClearSkill: () => void;
  onOpenCaseStudy: (index: number) => void;
}

interface CaseStudyCardProps {
  cs: CaseStudy;
  index: number;
  lang: Language;
  t: TranslationDict;
  isPlaying: boolean;
  isHighlighted: boolean;
  onToggleSound: (cs: CaseStudy, index: number) => void;
  onOpenCaseStudy: (index: number) => void;
}

const CaseStudyCard: React.FC<CaseStudyCardProps> = ({
  cs,
  index,
  lang,
  t,
  isPlaying,
  isHighlighted,
  onToggleSound,
  onOpenCaseStudy,
}) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-linked parallax lift, gentle 3D focus tilt & zoom on the video browser frame
  const mockupY = useTransform(scrollYProgress, [0, 0.5, 1], [26, 0, -20]);
  const mockupScale = useTransform(scrollYProgress, [0, 0.45, 0.72, 1], [0.94, 1.015, 1.015, 0.975]);
  const mockupRotateX = useTransform(scrollYProgress, [0, 0.45, 1], [4.5, 0, -2]);

  const isFa = lang === 'fa';
  const copy = cs[lang];
  const spanClass = cs.layout === 'full' ? 'lg:col-span-12' : 'lg:col-span-6';
  const displayNum = isFa ? cs.numFa : cs.num;
  const readRibbonItems = Array.from({ length: 10 }, () => copy.readTime);

  return (
    <motion.article
      ref={cardRef}
      id={`case-study-${cs.id}`}
      initial={{ opacity: 0, y: 40, clipPath: 'inset(7% 0% 0% 0% round 28px)' }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: 'inset(0% 0% 0% 0% round 28px)',
      }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.8,
        delay: cs.layout === 'half' && index % 2 === 0 ? 0.08 : 0,
        ease: EDITORIAL_EASE,
      }}
      className={`${spanClass} relative rounded-[28px] border border-ink bg-cream-card overflow-hidden will-change-transform`}
    >
      <div
        className={`h-full flex flex-col justify-between transition-opacity duration-200 ${
          isHighlighted ? 'opacity-100' : 'opacity-45'
        }`}
      >
      {/* Upper Visual Showcase Stage */}
      <div className="p-2.5 sm:p-3 pb-0">
        <div
          className={`${cs.stageBgClass} rounded-[20px] border border-ink/10 overflow-hidden flex flex-col justify-between relative [perspective:1200px]`}
        >
          {/* Product Interactive Mockup / Video Stage with Scroll-Linked 3D Zoom & Lift */}
          <div className="p-5 sm:p-7 md:p-8 flex flex-col gap-5">
            <motion.div
              style={{
                y: mockupY,
                scale: mockupScale,
                rotateX: mockupRotateX,
                transformStyle: 'preserve-3d',
              }}
              className="will-change-transform"
            >
              <CaseStudyMockup
                id={cs.id}
                url={cs.url}
                videoSrc={cs.videoSrc}
                liveUrl={cs.liveUrl}
                livePreviewLabel={t.livePreviewLabel}
              />
            </motion.div>

            {/* Optional Insights Callout Strip */}
            {copy.insights && (
              <div className="rounded-2xl border border-ink/15 bg-cream/95 p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-6">
                  {copy.insights.map((insight, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="font-display font-bold text-2xl text-ink tabular-nums leading-snug">
                        {insight.value}
                      </span>
                      <span className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                        {insight.label}
                      </span>
                    </div>
                  ))}
                </div>
                <span
                  className={`text-ink-muted font-semibold ${
                    isFa
                      ? 'text-xs'
                      : 'font-mono text-[11px] uppercase tracking-[0.12em]'
                  }`}
                >
                  {t.insightsLabel}
                </span>
              </div>
            )}

            {/* Floating Sound Toggle Pill */}
            <div className="flex items-center justify-end">
              <motion.button
                type="button"
                onClick={() => onToggleSound(cs, index)}
                aria-pressed={isPlaying}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  isPlaying
                    ? 'bg-ink text-cream border-ink'
                    : 'bg-cream-card text-ink border-ink/20 hover:border-ink'
                }`}
              >
                {isPlaying ? (
                  <>
                    <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                      <span className="w-0.5 h-full bg-tangerine eq-bar-1 origin-bottom" />
                      <span className="w-0.5 h-full bg-tangerine eq-bar-2 origin-bottom" />
                      <span className="w-0.5 h-full bg-tangerine eq-bar-3 origin-bottom" />
                    </span>
                    <span>{t.soundPlayingLabel}</span>
                    <VolumeX className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.soundLabel}</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* Scrolling "✦ X min Read" Dark Ribbon Ticker */}
          <div
            className="bg-ink text-cream py-2.5 marquee-pause overflow-hidden border-t border-ink"
            aria-label={copy.readTime}
          >
            <div className="marquee-track-fast items-center gap-8">
              {readRibbonItems.map((label, idx) => (
                <span
                  key={idx}
                  className="font-mono text-xs whitespace-nowrap inline-flex items-center gap-2"
                >
                  <span className="text-tangerine" aria-hidden="true">
                    ✦
                  </span>
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lower Editorial Case Study Footer */}
      <div className="p-6 sm:p-8 flex flex-col gap-5">
        {/* Meta Strip: CASE STUDY 0X + Tags */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
          <span
            className={`text-xs font-semibold text-ink tabular-nums ${
              isFa ? '' : 'font-mono uppercase tracking-[0.1em]'
            }`}
          >
            {t.caseStudyLabel} {displayNum}
          </span>
          <span
            className={`text-ink-muted ${
              isFa ? 'text-xs font-medium' : 'font-mono text-[11px] uppercase tracking-[0.06em]'
            }`}
          >
            {copy.tags}
          </span>
        </div>

        {/* Editorial Mixed-Weight Headline */}
        <h3
          className={`font-sans text-ink text-balance ${
            isFa
              ? 'text-[20px] sm:text-[23px] md:text-[26px] leading-[1.58]'
              : 'text-[22px] sm:text-[26px] md:text-[30px] leading-[1.28] tracking-[-0.02em]'
          }`}
        >
          <strong className="font-display font-bold">{copy.headlineBold}</strong>{' '}
          <span className="font-normal text-ink-muted">{copy.headlineLight}</span>
        </h3>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <motion.button
            type="button"
            onClick={() => onOpenCaseStudy(index)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-ink text-cream text-sm font-semibold transition-colors duration-150 hover:bg-tangerine whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {t.viewCaseStudy}
          </motion.button>

          {cs.hasLiveWebsite &&
            (cs.liveUrl ? (
              <motion.a
                href={cs.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="group/btn inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full border border-ink bg-cream-card text-ink text-sm font-semibold transition-colors duration-150 hover:bg-ink hover:text-cream whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span>{t.liveWebsite}</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 rtl:-scale-x-100 transition-transform duration-200 group-hover/btn:translate-x-0.5 rtl:group-hover/btn:-translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            ) : (
              <motion.button
                type="button"
                onClick={() => onOpenCaseStudy(index)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="group/btn inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full border border-ink bg-cream-card text-ink text-sm font-semibold transition-colors duration-150 hover:bg-ink hover:text-cream whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span>{t.liveWebsite}</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 rtl:-scale-x-100 transition-transform duration-200 group-hover/btn:translate-x-0.5 rtl:group-hover/btn:-translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.button>
            ))}
        </div>
      </div>
      </div>
    </motion.article>
  );
};

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({
  lang,
  t,
  studies,
  selectedSkillId,
  onClearSkill,
  onOpenCaseStudy,
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const isFa = lang === 'fa';

  const selectedSkillLabel = selectedSkillId
    ? t.skills.find((s) => s.id === selectedSkillId)?.label ?? null
    : null;

  useEffect(() => {
    return () => {
      soundEngine.stopAmbient();
    };
  }, []);

  const handleToggleSound = (cs: CaseStudy, index: number) => {
    if (playingId === cs.id) {
      soundEngine.stopAmbient();
      setPlayingId(null);
    } else {
      soundEngine.playCaseStudyAmbient(index);
      setPlayingId(cs.id);
    }
  };

  return (
    <section id="work" className="py-12 md:py-20">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Oversized Monumental "Featured Work" Heading */}
        <div className="mb-10 md:mb-14 flex flex-wrap items-end justify-between gap-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="overflow-hidden py-1"
          >
            <motion.h2
              variants={{
                hidden: { y: '60%', opacity: 0 },
                visible: { y: '0%', opacity: 1 },
              }}
              transition={{ duration: 0.78, ease: EDITORIAL_EASE }}
              className={`font-display font-bold text-ink text-balance will-change-transform ${
                isFa
                  ? 'text-[42px] sm:text-[64px] md:text-[84px] lg:text-[96px] leading-[1.15]'
                  : 'text-[52px] sm:text-[84px] md:text-[124px] lg:text-[148px] leading-[0.92] tracking-[-0.04em]'
              }`}
            >
              {t.featuredWorkTitle}
            </motion.h2>
          </motion.div>

          {selectedSkillLabel && (
            <motion.button
              type="button"
              onClick={onClearSkill}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-full border border-ink bg-ink text-cream text-xs font-medium cursor-pointer hover:bg-tangerine hover:border-tangerine transition-colors whitespace-nowrap"
            >
              {selectedSkillLabel} ×
            </motion.button>
          )}
        </div>

        {/* 1 + 2 + 1 Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          {studies.map((cs, index) => (
            <CaseStudyCard
              key={cs.id}
              cs={cs}
              index={index}
              lang={lang}
              t={t}
              isPlaying={playingId === cs.id}
              isHighlighted={!selectedSkillId || cs.skillIds.includes(selectedSkillId)}
              onToggleSound={handleToggleSound}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
