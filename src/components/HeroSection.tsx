import React from 'react';
import { TranslationDict } from '../data/portfolioData';

interface HeroSectionProps {
  t: TranslationDict;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ t }) => {
  const repeatedSkills = [...t.skills, ...t.skills];

  return (
    <section
      id="about"
      className="pt-gutter-xl pb-section md:pt-section md:pb-section border-b border-outline"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin">
        <div className="max-w-5xl flex flex-col gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <span
              className="inline-block w-2 h-2 rounded-full bg-accent-emerald shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              {t.heroEyebrow}
            </span>
          </div>

          <h1 className="text-balance">
            <span className="block font-editorial italic text-editorial-lg-mobile md:text-editorial-lg text-on-surface-variant mb-gutter-xs">
              {t.heroCreative}
            </span>
            <span className="block font-display text-display-xl-mobile md:text-display-xl uppercase text-on-surface">
              {t.heroTitle}
            </span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            {t.heroIntro}
          </p>
        </div>
      </div>

      {/* Kinetic Marquee Strip of Skill Tags */}
      <div
        className="mt-gutter-xl md:mt-section border-y border-outline bg-surface-container-low/60 py-gutter-md marquee-wrapper overflow-hidden"
        aria-label="Core skills"
      >
        <div className="marquee-track items-center gap-gutter-md">
          {repeatedSkills.map((skill, idx) => (
            <span
              key={`${skill}-${idx}`}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full border border-outline bg-surface text-on-surface font-mono text-mono-sm whitespace-nowrap shrink-0"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-on-surface-variant shrink-0"
                aria-hidden="true"
              />
              <span>{skill}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
