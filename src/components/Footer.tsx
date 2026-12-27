import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Check, Copy } from 'lucide-react';
import { Language, TranslationDict } from '../data/portfolioData';

interface FooterProps {
  lang: Language;
  t: TranslationDict;
}

const CONTACT_EMAIL = 'kouroshk.pv@gmail.com';
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Footer: React.FC<FooterProps> = ({ lang, t }) => {
  const [copied, setCopied] = useState(false);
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
        {/* Monumental Centered CTA Block */}
        <div className="flex flex-col items-center text-center gap-6">
          <h2
            className={`font-display font-extrabold text-ink text-balance ${
              isFa
                ? 'text-[36px] sm:text-[52px] md:text-[68px] leading-[1.28]'
                : 'uppercase text-[42px] sm:text-[64px] md:text-[88px] leading-[0.9] tracking-[-0.06em]'
            }`}
          >
            <span className="block overflow-hidden py-0.5">
              <motion.span
                initial={{ y: '108%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
                className="block will-change-transform"
              >
                {t.footerLineOne}
              </motion.span>
            </span>
            <span className="block overflow-hidden py-0.5">
              <motion.span
                initial={{ y: '108%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.72, delay: 0.1, ease: EDITORIAL_EASE }}
                className="block will-change-transform"
              >
                {t.footerLineTwo}
              </motion.span>
            </span>
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.18, ease: EDITORIAL_EASE }}
            className="flex flex-col items-center gap-3 mt-2"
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
              href="https://linkedin.com"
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
