import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ArchiveProjectDetail, Language, TimelineRow, TranslationDict } from '../data/portfolioData';

interface ProjectsTimelineProps {
  lang: Language;
  t: TranslationDict;
  rows: TimelineRow[];
  onSelectCaseStudy: (slideIndex: number) => void;
  onSelectArchive: (archive: ArchiveProjectDetail) => void;
}

export const ProjectsTimeline: React.FC<ProjectsTimelineProps> = ({
  lang,
  t,
  rows,
  onSelectCaseStudy,
  onSelectArchive,
}) => {
  const handleRowClick = (row: TimelineRow) => {
    if (row.slideIndex !== null) {
      onSelectCaseStudy(row.slideIndex);
    } else if (row.archiveDetail) {
      onSelectArchive(row.archiveDetail);
    }
  };

  return (
    <section id="timeline" className="py-section border-b border-outline">
      <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant block mb-gutter-xs">
              {t.timelineEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {t.timelineTitle}
            </h2>
          </div>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            {t.timelineSpan}
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-start">
            <thead>
              <tr className="border-b border-outline">
                <th
                  scope="col"
                  className="py-gutter-md pe-gutter-md text-start font-mono text-mono-sm uppercase text-on-surface-variant"
                >
                  {t.colProject}
                </th>
                <th
                  scope="col"
                  className="py-gutter-md px-gutter-md text-start font-mono text-mono-sm uppercase text-on-surface-variant"
                >
                  {t.colYear}
                </th>
                <th
                  scope="col"
                  className="py-gutter-md ps-gutter-md text-end font-mono text-mono-sm uppercase text-on-surface-variant"
                >
                  {t.colType}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {rows.map((row) => {
                const typeLabel = lang === 'fa' ? row.typeFa : row.typeEn;
                return (
                  <tr
                    key={row.id}
                    tabIndex={0}
                    role="button"
                    onClick={() => handleRowClick(row)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleRowClick(row);
                      }
                    }}
                    className="group cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <td className="py-gutter-lg pe-gutter-md font-title text-title-md text-on-surface group-hover:translate-x-1 transition-transform duration-state-change ease-state-change">
                      {row.name}
                    </td>
                    <td className="py-gutter-lg px-gutter-md font-mono text-mono-sm text-on-surface-variant tabular-nums whitespace-nowrap">
                      {row.year}
                    </td>
                    <td className="py-gutter-lg ps-gutter-md text-end font-label text-label-lg text-on-surface-variant group-hover:text-on-surface whitespace-nowrap">
                      <span className="inline-flex items-center justify-end gap-gutter-xs">
                        <span>{typeLabel}</span>
                        <ArrowUpRight
                          className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-state-change ease-state-change shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
