import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock, Sparkles } from 'lucide-react';
import { CaseStudy, Language, TranslationDict } from '../data/portfolioData';
import { CaseStudyMockup } from './CaseStudyMockups';

interface FeaturedWorkProps {
  lang: Language;
  t: TranslationDict;
  studies: CaseStudy[];
  currentIndex: number;
  slideKey: number;
  onPrev: () => void;
  onNext: () => void;
  onOpenModal: () => void;
}

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({
  lang,
  t,
  studies,
  currentIndex,
  slideKey,
  onPrev,
  onNext,
  onOpenModal,
}) => {
  const cs = studies[currentIndex];
  const copy = cs[lang];

  return (
    <section id="work" className="py-section border-b border-outline relative overflow-hidden">
      {/* Dynamic Ambient Accent Glow */}
      <div
        className={`pointer-events-none absolute -top-24 end-0 w-[640px] h-[640px] rounded-full ${cs.glowClass} blur-3xl transition-colors duration-slide-transition ease-slide-transition`}
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin relative z-10">
        {/* Showcase Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-lg border-b border-outline mb-gutter-xl">
          <div className="flex items-center gap-gutter-md">
            <span className="font-mono text-mono-sm uppercase text-on-surface tabular-nums">
              {t.caseStudyLabel} {cs.num}
            </span>
            <span className="text-outline-strong" aria-hidden="true">
              •
            </span>
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              {copy.tags}
            </span>
          </div>

          {/* Reading Time Badge */}
          <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-outline bg-surface-container-low text-on-surface-variant font-mono text-mono-sm">
            <Sparkles className="w-3.5 h-3.5 text-on-surface shrink-0" aria-hidden="true" />
            <span>{copy.readTime}</span>
          </div>
        </div>

        {/* Two-Column Case Study Grid */}
        <div
          key={`${cs.id}-${slideKey}`}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center ${
            slideKey > 0 ? 'slide-enter' : ''
          }`}
        >
          {/* Left Column: Editorial Story & Controls */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                {copy.title}
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {copy.desc}
              </p>
            </div>

            {/* Key Metric Highlight */}
            <div className="p-gutter-lg rounded-md border border-outline bg-surface-container-low flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {copy.metricValue}
              </span>
              <span className="font-body text-body-md text-on-surface-variant">
                {copy.metricLabel}
              </span>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary font-label text-label-lg transition-transform duration-state-change ease-state-change hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{t.viewCaseStudy}</span>
              </button>

              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-outline bg-surface-container-low text-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-outline-strong hover:bg-surface-container whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.liveWebsite}</span>
              </button>
            </div>

            {/* Oversized Back / Next Navigation Arrows */}
            <div className="flex items-center justify-between pt-gutter-lg border-t border-outline mt-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label={t.prevSlideAria}
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-outline bg-surface-container-low text-on-surface transition-colors duration-state-change ease-state-change hover:border-outline-strong hover:bg-surface-container cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onNext}
                  aria-label={t.nextSlideAria}
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-outline bg-surface-container-low text-on-surface transition-colors duration-state-change ease-state-change hover:border-outline-strong hover:bg-surface-container cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Slide Counter */}
              <div className="flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  {cs.num} / 0{studies.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Contrast UI Mockup Preview Frame */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-outline bg-surface-container p-gutter-md md:p-gutter-lg relative overflow-hidden">
              {/* Window Chrome */}
              <div
                className="flex items-center justify-between pb-gutter-md mb-gutter-md border-b border-outline"
                dir="ltr"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-outline-strong" />
                  <span className="w-2.5 h-2.5 rounded-full bg-outline-strong" />
                  <span className="w-2.5 h-2.5 rounded-full bg-outline-strong" />
                </div>
                <span className="font-mono text-mono-sm text-on-surface-variant">{cs.url}</span>
                <Lock className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
              </div>

              {/* Dynamic Mockup Content Container */}
              <div className="min-h-[340px]">
                <CaseStudyMockup id={cs.id} lang={lang} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
