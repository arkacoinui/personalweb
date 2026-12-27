import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ArchiveProjectDetail, Language, TimelineRow, TranslationDict } from '../data/portfolioData';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ProjectsTimelineProps {
  lang: Language;
  t: TranslationDict;
  rows: TimelineRow[];
  onSelectCaseStudy: (caseStudyIndex: number) => void;
  onSelectArchive: (archive: ArchiveProjectDetail) => void;
}

const KineticDiagonalArrow: React.FC<{ isHovered: boolean; isExternal: boolean }> = ({
  isHovered,
  isExternal,
}) => (
  <span
    className="relative inline-flex items-center justify-center w-4 h-4 overflow-hidden shrink-0"
    aria-hidden="true"
  >
    <ArrowUpRight
      className={`w-4 h-4 rtl:-scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExternal ? 'opacity-75' : 'opacity-55'
      } ${
        isHovered
          ? 'translate-x-4 rtl:-translate-x-4 -translate-y-4 opacity-0'
          : 'translate-x-0 translate-y-0'
      }`}
    />
    <ArrowUpRight
      className={`w-4 h-4 rtl:-scale-x-100 absolute inset-0 text-tangerine transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isHovered
          ? 'translate-x-0 translate-y-0 opacity-100'
          : '-translate-x-4 rtl:translate-x-4 translate-y-4 opacity-0'
      }`}
    />
  </span>
);

export const ProjectsTimeline: React.FC<ProjectsTimelineProps> = ({
  lang,
  t,
  rows,
  onSelectCaseStudy,
  onSelectArchive,
}) => {
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
  const isFa = lang === 'fa';

  const handleRowClick = (row: TimelineRow) => {
    if (row.caseStudyIndex !== null) {
      onSelectCaseStudy(row.caseStudyIndex);
    } else if (row.archiveDetail) {
      onSelectArchive(row.archiveDetail);
    }
  };

  return (
    <section id="timeline" className="py-16 md:py-24 border-t border-ink/10">
      <div className="max-w-[1180px] mx-auto px-5 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="mb-10 md:mb-12 overflow-hidden py-1"
        >
          <motion.h2
            variants={{
              hidden: { y: '60%', opacity: 0 },
              visible: { y: '0%', opacity: 1 },
            }}
            transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
            className={`font-display font-bold text-ink will-change-transform ${
              isFa
                ? 'text-[38px] sm:text-[50px] md:text-[58px] leading-[1.2]'
                : 'text-[44px] sm:text-[58px] md:text-[68px] leading-none tracking-[-0.04em]'
            }`}
          >
            {t.timelineTitle}
          </motion.h2>
        </motion.div>

        <div
          className="w-full"
          role="table"
          aria-label={t.timelineTitle}
          onMouseLeave={() => setHoveredRowId(null)}
        >
          {/* Header Row */}
          <div role="rowgroup">
            <div
              role="row"
              className="grid grid-cols-[minmax(0,1.4fr)_auto_auto] sm:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)_minmax(0,0.9fr)] items-center border-b border-ink px-2 sm:px-3"
            >
              <div
                role="columnheader"
                className={`py-4 pe-4 text-start font-semibold text-ink-muted ${
                  isFa ? 'text-xs' : 'font-mono text-xs uppercase tracking-[0.08em]'
                }`}
              >
                {t.colProject}
              </div>
              <div
                role="columnheader"
                className={`py-4 px-3 sm:px-4 text-start font-semibold text-ink-muted ${
                  isFa ? 'text-xs' : 'font-mono text-xs uppercase tracking-[0.08em]'
                }`}
              >
                {t.colYear}
              </div>
              <div
                role="columnheader"
                className={`py-4 ps-3 sm:ps-4 text-end font-semibold text-ink-muted ${
                  isFa ? 'text-xs' : 'font-mono text-xs uppercase tracking-[0.08em]'
                }`}
              >
                {t.colType}
              </div>
            </div>
          </div>

          {/* Interactive Timeline Rows with Magnetic Sliding Hover Highlight */}
          <div role="rowgroup" className="divide-y divide-ink/15">
            {rows.map((row, idx) => {
              const typeLabel = isFa ? row.typeFa : row.typeEn;
              const yearLabel = isFa ? row.yearFa : row.year;
              const isHovered = hoveredRowId === row.id;

              return (
                <motion.div
                  key={row.id}
                  role="row"
                  tabIndex={0}
                  data-cursor="interactive"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.045,
                    ease: EDITORIAL_EASE,
                  }}
                  onMouseEnter={() => setHoveredRowId(row.id)}
                  onFocus={() => setHoveredRowId(row.id)}
                  onBlur={() => setHoveredRowId((curr) => (curr === row.id ? null : curr))}
                  onClick={() => handleRowClick(row)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleRowClick(row);
                    }
                  }}
                  className="group relative grid grid-cols-[minmax(0,1.4fr)_auto_auto] sm:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)_minmax(0,0.9fr)] items-center cursor-pointer px-2 sm:px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink rounded-xl"
                >
                  {/* Magnetic Gliding Background Highlight */}
                  {isHovered && (
                    <motion.span
                      layoutId="timeline-hover-backdrop"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-0 rounded-xl bg-butter/45 border border-ink/10 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}

                  <div
                    role="cell"
                    className="relative z-10 py-5 sm:py-6 pe-4 font-display text-lg sm:text-xl font-semibold text-ink transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 rtl:group-hover:-translate-x-2"
                  >
                    {row.name}
                  </div>

                  <div
                    role="cell"
                    className="relative z-10 py-5 sm:py-6 px-3 sm:px-4 font-mono text-sm text-ink-muted tabular-nums whitespace-nowrap transition-colors duration-150 group-hover:text-ink"
                  >
                    {yearLabel}
                  </div>

                  <div
                    role="cell"
                    className="relative z-10 py-5 sm:py-6 ps-3 sm:ps-4 text-end text-sm font-semibold text-ink-muted group-hover:text-tangerine whitespace-nowrap transition-colors duration-150"
                  >
                    {row.liveUrl ? (
                      <a
                        href={row.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-end gap-1.5 hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink rounded-sm"
                      >
                        <span>{typeLabel}</span>
                        <KineticDiagonalArrow isHovered={isHovered} isExternal={true} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center justify-end gap-1.5">
                        <span>{typeLabel}</span>
                        <KineticDiagonalArrow isHovered={isHovered} isExternal={false} />
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
