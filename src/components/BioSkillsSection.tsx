import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Layers, PenTool, Sparkles } from 'lucide-react';
import { Language, SkillId, TranslationDict } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

const AVATAR_SRC = '/assets/aistudio/Gemini_Generated_Image_d197add136e802ea_d923f27c.jpeg';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SKILL_HOVER_COLORS = [
  'hover:bg-tangerine hover:text-cream hover:border-tangerine',
  'hover:bg-ink hover:text-cream hover:border-ink',
  'hover:bg-violet hover:text-cream hover:border-violet',
  'hover:bg-emerald hover:text-cream hover:border-emerald',
];

const SKILL_ACTIVE_COLORS = [
  'bg-tangerine text-cream border-tangerine',
  'bg-ink text-cream border-ink',
  'bg-violet text-cream border-violet',
  'bg-emerald text-cream border-emerald',
];

interface BioSkillsSectionProps {
  lang: Language;
  t: TranslationDict;
  selectedSkillId: SkillId | null;
  onSelectSkill: (skillId: SkillId | null) => void;
}

export const BioSkillsSection: React.FC<BioSkillsSectionProps> = ({
  lang,
  t,
  selectedSkillId,
  onSelectSkill,
}) => {
  const [avatarLoaded, setAvatarLoaded] = useState(true);
  const isFa = lang === 'fa';

  const handleSkillClick = (skillId: SkillId) => {
    soundEngine.playTick(620);
    onSelectSkill(selectedSkillId === skillId ? null : skillId);
  };

  return (
    <section id="about" className="py-16 md:py-24 overflow-visible">
      <div className="max-w-[1040px] mx-auto px-5 md:px-10 flex flex-col items-center gap-12 md:gap-16 overflow-visible">
        {/* Iconic Illustrated Inline Bio Statement */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          className="text-center overflow-visible will-change-transform"
        >
          <p
            className={`font-sans font-medium text-ink text-balance overflow-visible ${
              isFa
                ? 'text-[22px] sm:text-[29px] md:text-[36px] leading-[1.82]'
                : 'text-[26px] sm:text-[34px] md:text-[42px] leading-[1.42] tracking-[-0.025em]'
            }`}
          >
            <span>{t.bioHi}</span>{' '}
            <span
              data-cursor="interactive"
              className="relative inline-flex items-center justify-center align-middle mx-1.5 -mt-1.5 w-11 h-11 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-ink shadow-xs bg-cream-muted cursor-pointer transition-all duration-500 ease-out hover:scale-125 hover:z-50 hover:shadow-2xl hover:brightness-105 will-change-transform"
            >
              {avatarLoaded ? (
                <img
                  src={AVATAR_SRC}
                  alt="Kourosh Karami portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarLoaded(false)}
                  className="w-full h-full object-cover object-top scale-[2.1] translate-x-[40%] translate-y-[36%]"
                />
              ) : (
                <span className="w-full h-full bg-butter inline-flex items-center justify-center font-display font-bold text-base">
                  KK
                </span>
              )}
            </span>{' '}
            <strong className="font-display font-bold text-ink">{t.bioName}</strong>{' '}
            <span>{t.bioSince}</span>{' '}
            <span
              className={`inline-flex items-center px-3.5 py-0.5 mx-1 rounded-full border border-ink bg-butter font-semibold tabular-nums align-middle ${
                isFa
                  ? 'text-[18px] sm:text-[22px] md:text-[26px] leading-snug'
                  : 'font-mono text-[20px] sm:text-[24px] md:text-[28px]'
              }`}
            >
              {t.bioSinceYear}
            </span>{' '}
            <span>{t.bioFocused}</span>{' '}
            <span
              className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-ink/25 bg-cream-card align-middle mx-1 -mt-1 text-tangerine"
              aria-hidden="true"
            >
              <PenTool className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>{' '}
            <span>{t.bioAndBuilding}</span>{' '}
            <span
              className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-ink/25 bg-cream-card align-middle mx-1 -mt-1 text-violet"
              aria-hidden="true"
            >
              <Code2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <span>{t.bioBrands}</span>{' '}
            <span
              className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-ink/25 bg-cream-card align-middle mx-1 -mt-1 text-emerald"
              aria-hidden="true"
            >
              <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>{' '}
            <span>{t.bioExperiences}</span>{' '}
            <span
              className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-ink/25 bg-cream-card align-middle mx-1 -mt-1 text-ink"
              aria-hidden="true"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <span>{t.bioEnding}</span>
          </p>
        </motion.div>

        {/* "with my skills in:" + Tactile Interactive Skills Cluster */}
        <div className="w-full flex flex-col items-center gap-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="overflow-hidden"
          >
            <motion.h2
              variants={{
                hidden: { y: '60%', opacity: 0 },
                visible: { y: '0%', opacity: 1 },
              }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className={`text-ink-muted text-center will-change-transform ${
                isFa
                  ? 'text-2xl sm:text-3xl md:text-[34px] font-semibold leading-snug'
                  : 'font-serif italic text-3xl sm:text-4xl md:text-[46px] tracking-[-0.01em]'
              }`}
            >
              {t.skillsLead}
            </motion.h2>
          </motion.div>

          <div
            className="flex flex-wrap items-center justify-center gap-3 md:gap-3.5 max-w-4xl"
            role="group"
            aria-label={t.skillsLead}
          >
            {t.skills.map((skill, idx) => {
              const isSelected = selectedSkillId === skill.id;
              const hoverStyle = SKILL_HOVER_COLORS[idx % SKILL_HOVER_COLORS.length];
              const activeStyle = SKILL_ACTIVE_COLORS[idx % SKILL_ACTIVE_COLORS.length];
              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  onClick={() => handleSkillClick(skill.id)}
                  aria-pressed={isSelected}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{
                    opacity: { duration: 0.42, delay: idx * 0.035, ease: EDITORIAL_EASE },
                    y: { duration: 0.42, delay: idx * 0.035, ease: EDITORIAL_EASE },
                    scale: { type: 'spring', stiffness: 450, damping: 28 },
                  }}
                  className={`px-5 py-2.5 rounded-full border text-sm md:text-[15px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                    isSelected
                      ? activeStyle
                      : `border-ink bg-cream-card text-ink ${hoverStyle}`
                  }`}
                >
                  {skill.label}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
