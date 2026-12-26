import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { TranslationDict } from '../data/portfolioData';

interface FooterProps {
  t: TranslationDict;
}

const CONTACT_EMAIL = 'kouroshk.pv@gmail.com';

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts; mailto link remains active.
    }
  };

  return (
    <footer id="contact" className="py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-lg max-w-4xl">
          <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
            {t.footerEyebrow}
          </span>
          <h2 className="font-display text-display-xl-mobile md:text-display-xl uppercase text-on-surface text-balance">
            {t.footerHeading}
          </h2>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group inline-flex items-center gap-gutter-md font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change border-b border-outline hover:border-on-surface pb-gutter-xs"
            >
              <span>{CONTACT_EMAIL}</span>
              <ArrowUpRight
                className="w-7 h-7 transition-transform duration-state-change ease-state-change group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0"
                aria-hidden="true"
              />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={t.copyEmailAria}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-outline bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:border-outline-strong transition-colors duration-state-change ease-state-change font-mono text-mono-sm cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent-emerald shrink-0" aria-hidden="true" />
                  <span className="text-on-surface">{t.emailCopied}</span>
                </>
              ) : (
                <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-gutter-xl mt-gutter-lg border-t border-outline flex flex-wrap items-center justify-between gap-gutter-lg">
          <a
            href="#top"
            className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.backToTop}</span>
          </a>

          <div className="flex items-center gap-gutter-xl">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-mono-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              LINKEDIN
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-mono-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              GITHUB
            </a>
          </div>

          <p className="font-mono text-mono-sm text-on-surface-variant">{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
