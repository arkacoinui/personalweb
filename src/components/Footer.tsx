import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { Language, TranslationDict } from '../data/portfolioData';

interface FooterProps {
  lang: Language;
  t: TranslationDict;
}

const CONTACT_EMAIL = 'contact@kouroshkarami.com';
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Footer: React.FC<FooterProps> = ({ lang, t }) => {
  const [copied, setCopied] = useState(false);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ctaRef, { once: true, amount: 0.1 });
  const isFa = lang === 'fa';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable; mailto link remains active
    }
  };

  return (
    <footer id="contact" className="pt-20 pb-12 md:pt-28 md:pb-14 border-t border-ink/10">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 flex flex-col gap-16 md:gap-20">
        {/* Monumental Centered Editorial CTA Block */}
        <div
          ref={ctaRef}
          className="flex flex-col items-center text-center gap-6 md:gap-7 max-w-4xl mx-auto"
        >
          {/* Main Headline */}
          <div className="overflow-hidden py-1">
            <motion.h2
              initial={{ y: '48%', opacity: 0 }}
              animate={isInView ? { y: '0%', opacity: 1 } : { y: '48%', opacity: 0 }}
              transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
              className={`font-display font-extrabold text-ink text-balance will-change-transform ${
                isFa
                  ? 'text-[34px] sm:text-[48px] md:text-[62px] leading-[1.3]'
                  : 'text-[40px] sm:text-[58px] md:text-[74px] leading-[1.04] tracking-[-0.04em]'
              }`}
            >
              {t.footerHeadline}
            </motion.h2>
          </div>

          {/* Signature Orange Editorial Accent Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EDITORIAL_EASE }}
            className="w-16 h-[3px] rounded-full bg-tangerine origin-center will-change-transform"
            aria-hidden="true"
          />

          {/* Short Muted Editorial Subtext */}
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 16, opacity: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: EDITORIAL_EASE }}
            className={`text-ink-muted text-balance max-w-2xl will-change-transform ${
              isFa
                ? 'text-base sm:text-lg leading-[1.85]'
                : 'text-base sm:text-lg md:text-[19px] leading-relaxed'
            }`}
          >
            {t.footerSubtext}
          </motion.p>

          {/* Contact Email Block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, delay: 0.28, ease: EDITORIAL_EASE }}
            className="flex flex-col items-center gap-3 mt-2 will-change-transform"
          >
            <span
              className={
                isFa ? 'text-base text-ink-muted font-medium' : 'font-serif italic text-lg text-ink-muted'
              }
            >
              {t.contactMeLabel}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3" dir="ltr">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl text-ink hover:text-tangerine transition-colors duration-150 border-b-2 border-ink hover:border-tangerine pb-1"
              >
                {CONTACT_EMAIL}
              </a>

              <motion.button
                type="button"
                onClick={handleCopy}
                whileTap={{ scale: 0.94 }}
                aria-label={t.copyEmailAria}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-ink/25 bg-cream-card text-ink hover:border-ink transition-colors duration-150 font-mono text-xs cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald shrink-0" aria-hidden="true" />
                    <span className={isFa ? 'font-fa' : ''}>{t.emailCopied}</span>
                  </>
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
              </motion.button>
            </div>

            {/* Minimal Direct Social Links Row */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-3">
              <a
                href="https://t.me/kouroshk97"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                className={`group inline-flex items-center gap-1 text-ink-muted hover:text-tangerine transition-colors duration-150 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
                  isFa
                    ? 'text-sm font-medium'
                    : 'font-mono text-xs font-semibold uppercase tracking-[0.1em]'
                }`}
              >
                <span>{t.telegramLabel}</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 shrink-0 opacity-70 group-hover:opacity-100 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>

              <span className="text-ink/25 select-none" aria-hidden="true">
                ·
              </span>

              <a
                href="https://instagram.com/__kourosh.k97__"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                className={`group inline-flex items-center gap-1 text-ink-muted hover:text-tangerine transition-colors duration-150 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
                  isFa
                    ? 'text-sm font-medium'
                    : 'font-mono text-xs font-semibold uppercase tracking-[0.1em]'
                }`}
              >
                <span>{t.instagramLabel}</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 shrink-0 opacity-70 group-hover:opacity-100 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="pt-8 border-t border-ink/15 flex flex-col sm:flex-row items-center justify-between gap-6">
          <a
            href="#top"
            className={`group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-ink/20 bg-cream-card text-xs text-ink hover:bg-ink hover:text-cream transition-colors duration-150 whitespace-nowrap ${
              isFa ? 'font-medium' : 'font-mono uppercase tracking-wider'
            }`}
          >
            <ArrowUp
              className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span>{t.backToTop}</span>
          </a>

          <div className="text-center text-xs text-ink-muted flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3">
            <span>{t.copyrightLineOne}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>{t.copyrightLineTwo}</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/kouroshk"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-xs font-semibold text-ink hover:text-tangerine transition-colors duration-150 whitespace-nowrap ${
                isFa ? '' : 'font-mono uppercase tracking-[0.08em]'
              }`}
            >
              {t.linkedinLabel}
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-xs font-semibold text-ink hover:text-tangerine transition-colors duration-150 whitespace-nowrap ${
                isFa ? '' : 'font-mono uppercase tracking-[0.08em]'
              }`}
            >
              {t.githubLabel}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
