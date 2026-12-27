import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Language, PARTNER_BRANDS, TranslationDict } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

const HERO_ART_SRC = '/src/assets/images/hero_editorial_art_1798261937178.jpg';

const ACCENT_THEMES = [
  { fill: '#FD601A', bgClass: 'bg-tangerine', textClass: 'text-tangerine' },
  { fill: '#9342FC', bgClass: 'bg-violet', textClass: 'text-violet' },
  { fill: '#3CB04C', bgClass: 'bg-emerald', textClass: 'text-emerald' },
] as const;

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HeroSectionProps {
  lang: Language;
  t: TranslationDict;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, t }) => {
  const [accentIndex, setAccentIndex] = useState(0);
  const [artLoaded, setArtLoaded] = useState(true);
  const heroSectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle grounded parallax & gentle scale-down as user scrolls past the Hero
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.945]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.86, 0.72]);
  const artY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  const activeAccent = ACCENT_THEMES[accentIndex];
  const activeAccentName = t.heroAccentNames[accentIndex];
  const partnerLoop = [...PARTNER_BRANDS, ...PARTNER_BRANDS, ...PARTNER_BRANDS];
  const isFa = lang === 'fa';

  const handleToggleAccent = () => {
    setAccentIndex((prev) => (prev + 1) % ACCENT_THEMES.length);
    soundEngine.playTick(480 + accentIndex * 110);
  };

  return (
    <section id="top" ref={heroSectionRef} className="relative pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="max-w-[1180px] mx-auto px-5 md:px-10">
        {/* Main Hero Editorial Collage Composition with Scroll Parallax & Scale */}
        <motion.div
          style={{ y: cardY, scale: cardScale, opacity: cardOpacity }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          className="rounded-[28px] border border-ink/35 bg-cream-card shadow-[0_2px_0_rgba(3,3,9,0.06)] p-6 sm:p-10 md:p-14 relative overflow-hidden will-change-transform origin-top"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Artwork + Bio Column (Left in LTR, Left/Second in RTL) */}
            <div
              className={`lg:col-span-5 flex flex-col gap-5 ${
                isFa ? 'order-2 lg:order-2' : 'order-1 lg:order-1'
              }`}
            >
              <motion.div
                initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0% round 16px)', scale: 1.03 }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)', scale: 1 }}
                transition={{ duration: 0.85, delay: 0.14, ease: EDITORIAL_EASE }}
                className="rounded-2xl overflow-hidden border border-ink/20 bg-cream-muted aspect-[16/10] relative will-change-transform"
              >
                {artLoaded ? (
                  <motion.img
                    style={{ y: artY }}
                    src={HERO_ART_SRC}
                    alt="Minimalist editorial painting with ink brushstrokes and geometric orange forms"
                    referrerPolicy="no-referrer"
                    onError={() => setArtLoaded(false)}
                    className="w-full h-full object-cover scale-[1.06] will-change-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-butter/40 text-ink font-serif italic text-xl">
                    Editorial Studio
                  </div>
                )}
              </motion.div>

              {/* Masked Bio Reveal */}
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.34, ease: EDITORIAL_EASE }}
                  className={`text-ink font-sans text-pretty will-change-transform ${
                    isFa
                      ? 'text-[16px] md:text-[17px] leading-[1.85]'
                      : 'text-[17px] md:text-[19px] leading-[1.5]'
                  }`}
                >
                  <strong
                    className={`font-display font-bold ${
                      isFa ? activeAccent.textClass : 'text-ink'
                    } transition-colors duration-200`}
                  >
                    {t.heroRoleBadge}
                    {isFa ? '؛' : ','}
                  </strong>{' '}
                  <span className="text-ink-muted">{t.heroManifestoTail}</span>
                </motion.p>
              </div>
            </div>

            {/* Monumental Headline Column (Right in LTR, Right/First in RTL) */}
            <div
              className={`lg:col-span-7 flex flex-col justify-between gap-6 ${
                isFa ? 'order-1 lg:order-1' : 'order-2 lg:order-2'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="overflow-hidden py-1">
                  <motion.span
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
                    className={`inline-block will-change-transform ${
                      isFa
                        ? 'text-xl sm:text-2xl md:text-[26px] font-medium text-ink-muted leading-snug'
                        : 'font-serif italic text-3xl sm:text-4xl md:text-5xl text-ink-muted leading-none'
                    }`}
                  >
                    {t.heroCreative}
                  </motion.span>
                </div>

                {/* Interactive Front Color Toggle */}
                <motion.button
                  type="button"
                  onClick={handleToggleAccent}
                  aria-label={t.heroAccentToggle}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.45, delay: 0.16, ease: EDITORIAL_EASE }}
                  className="group inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-ink/25 bg-cream hover:border-ink transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span
                    dir="ltr"
                    className={`w-6 h-3.5 rounded-full ${activeAccent.bgClass} relative inline-flex items-center transition-colors duration-200`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full bg-cream shadow-xs transition-transform duration-200 ${
                        accentIndex === 0
                          ? 'translate-x-0.5'
                          : accentIndex === 1
                            ? 'translate-x-1.5'
                            : 'translate-x-3'
                      }`}
                    />
                  </span>
                  <span
                    className={`text-ink whitespace-nowrap ${
                      isFa ? 'text-xs font-medium' : 'font-mono text-[11px] uppercase tracking-wider'
                    }`}
                  >
                    {activeAccentName}
                  </span>
                </motion.button>
              </div>

              <div className="relative">
                <h1
                  className={`font-display font-extrabold text-ink text-balance ${
                    isFa
                      ? 'text-[38px] sm:text-[52px] md:text-[62px] leading-[1.24]'
                      : 'uppercase text-[48px] sm:text-[68px] md:text-[86px] leading-[0.92] tracking-[-0.05em]'
                  }`}
                >
                  <span className="block overflow-hidden py-0.5">
                    <motion.span
                      initial={{ y: '108%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.78, delay: 0.14, ease: EDITORIAL_EASE }}
                      className="block will-change-transform"
                    >
                      {t.heroWordOne}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden py-0.5">
                    <motion.span
                      initial={{ y: '108%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.78, delay: 0.24, ease: EDITORIAL_EASE }}
                      className="flex items-center gap-3 md:gap-5 flex-wrap will-change-transform"
                    >
                      <span>{t.heroWordTwo}</span>
                      {/* Signature Editorial 4-Point Sparkle Star */}
                      <motion.svg
                        viewBox="0 0 64 64"
                        initial={{ scale: 0.4, opacity: 0, rotate: -45 }}
                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                        transition={{ duration: 0.75, delay: 0.36, ease: EDITORIAL_EASE }}
                        className="w-9 h-9 sm:w-11 sm:h-11 md:w-14 md:h-14 star-spin shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d="M32 2C33.8 18.8 45.2 30.2 62 32C45.2 33.8 33.8 45.2 32 62C30.2 45.2 18.8 33.8 2 32C18.8 30.2 30.2 18.8 32 2Z"
                          fill={activeAccent.fill}
                          className="transition-colors duration-200"
                        />
                      </motion.svg>
                    </motion.span>
                  </span>
                </h1>
              </div>

              {/* Elevated Contrast Editorial Metadata Bar */}
              <div className="pt-5 border-t border-ink/20 overflow-hidden">
                <motion.div
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.42, ease: EDITORIAL_EASE }}
                  className="flex flex-wrap items-center justify-between gap-4 text-ink/85 will-change-transform"
                >
                  <span className="font-mono text-[13px] md:text-sm font-semibold tracking-wide" dir="ltr">
                    KOUROSHKARAMI.COM
                  </span>
                  <span
                    className={
                      isFa
                        ? 'text-[13px] md:text-sm font-semibold text-ink/85'
                        : 'font-mono text-[13px] md:text-sm font-medium text-ink/85'
                    }
                  >
                    {t.heroFootnote}
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Partnering Caption */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48, ease: EDITORIAL_EASE }}
          className="mt-10 md:mt-12 flex flex-col items-center gap-5"
        >
          <p
            className={`text-center text-ink flex flex-wrap items-center justify-center gap-1.5 ${
              isFa ? 'text-base md:text-lg leading-relaxed' : 'font-serif text-lg md:text-xl'
            }`}
          >
            <span>{t.partnerPrefix}</span>
            <strong
              className={`font-semibold text-ink ${
                isFa ? 'text-base md:text-lg' : 'font-sans text-[15px] md:text-base tracking-tight'
              }`}
            >
              {t.partnerRole}
            </strong>
            <span>{t.partnerSuffix}</span>
          </p>
        </motion.div>
      </div>

      {/* Monochrome Partner & Product Wordmarks Marquee */}
      <div
        className="mt-6 border-y border-ink/10 py-5 marquee-pause overflow-hidden"
        aria-label="Teams and products collaborated with"
      >
        <div className="marquee-track items-center gap-12 md:gap-16">
          {partnerLoop.map((brand, idx) => (
            <div key={`${brand}-${idx}`} className="flex items-center gap-12 md:gap-16 shrink-0">
              <span
                dir="ltr"
                className="font-display text-lg md:text-xl font-bold tracking-[-0.02em] text-ink/45 hover:text-ink transition-colors duration-150 whitespace-nowrap select-none"
              >
                {brand}
              </span>
              <span className="text-tangerine/70 text-xs select-none" aria-hidden="true">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
