import React from 'react';
import { Language, TranslationDict } from '../data/portfolioData';

interface HeaderProps {
  lang: Language;
  t: TranslationDict;
  onLanguageChange: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, t, onLanguageChange }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-outline bg-surface/90 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="font-mono text-mono-sm uppercase text-on-surface tracking-widest hover:text-on-surface-variant transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          {t.brand}
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="#work"
            className="font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            {t.navWork}
          </a>
          <a
            href="#about"
            className="font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            {t.navAbout}
          </a>
          <a
            href="#timeline"
            className="font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            {t.navResume}
          </a>
          <a
            href="#contact"
            className="font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            {t.navContact}
          </a>
        </nav>

        {/* Language Toggle Pill (FA | EN) */}
        <div
          className="inline-flex items-center p-gutter-xs rounded-full border border-outline bg-surface-container-low shrink-0"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => onLanguageChange('fa')}
            aria-pressed={lang === 'fa'}
            className={`px-gutter-md py-gutter-xs rounded-full font-mono text-mono-sm transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              lang === 'fa'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            FA
          </button>
          <span
            className="text-outline-strong font-mono text-mono-sm select-none px-0.5"
            aria-hidden="true"
          >
            |
          </span>
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            aria-pressed={lang === 'en'}
            className={`px-gutter-md py-gutter-xs rounded-full font-mono text-mono-sm transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              lang === 'en'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
};
