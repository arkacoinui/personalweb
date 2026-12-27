import React from 'react';
import { Language, TranslationDict } from '../data/portfolioData';

interface HeaderProps {
  lang: Language;
  t: TranslationDict;
  onLanguageChange: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, t, onLanguageChange }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur-md">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className={`font-display font-bold text-ink hover:text-tangerine transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
            lang === 'fa'
              ? 'text-base md:text-[17px]'
              : 'text-sm md:text-[15px] uppercase tracking-[0.06em]'
          }`}
        >
          {t.brand}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden md:flex items-center gap-8 font-medium text-ink-muted ${
            lang === 'fa' ? 'text-[15px]' : 'text-[13px] tracking-[0.08em] uppercase'
          }`}
        >
          <a
            href="#work"
            className="hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {t.navWork}
          </a>
          <a
            href="#about"
            className="hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {t.navAbout}
          </a>
          <a
            href="#timeline"
            className="hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {t.navResume}
          </a>
          <a
            href="#contact"
            className="hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {t.navContact}
          </a>
        </nav>

        {/* Zone 3: Primary Action — Bilingual Language Switcher */}
        <div
          dir="ltr"
          className="inline-flex items-center p-1 rounded-full border border-ink/20 bg-cream-card shrink-0"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => onLanguageChange('fa')}
            aria-pressed={lang === 'fa'}
            className={`px-3 py-1 rounded-full font-mono text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              lang === 'fa' ? 'bg-ink text-cream' : 'text-ink-muted hover:text-ink'
            }`}
          >
            FA
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange('en')}
            aria-pressed={lang === 'en'}
            className={`px-3 py-1 rounded-full font-mono text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              lang === 'en' ? 'bg-ink text-cream' : 'text-ink-muted hover:text-ink'
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
};
