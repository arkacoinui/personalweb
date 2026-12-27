import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Lock, X } from 'lucide-react';
import { TranslationDict } from '../data/portfolioData';

export interface ModalPayload {
  eyebrow: string;
  title: string;
  summary: string;
  role: string;
  outcome: string;
  url: string;
  liveUrl?: string;
  highlights: string[];
}

interface ProjectModalProps {
  project: ModalPayload | null;
  t: TranslationDict;
  onClose: () => void;
}

const MODAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, t, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key="project-modal-dialog"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.32, ease: MODAL_EASE }}
            className="w-full max-w-2xl rounded-[28px] border border-ink bg-cream p-6 sm:p-8 flex flex-col gap-6 max-h-[90vh] overflow-y-auto shadow-2xl will-change-transform"
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-5">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-tangerine block mb-1.5">
                  {project.eyebrow}
                </span>
                <h3 id="modal-title" className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeModalAria}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-ink/25 bg-cream-card text-ink hover:bg-ink hover:text-cream transition-colors shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              <p className="text-base sm:text-lg leading-relaxed text-ink-soft">{project.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-ink/15 bg-cream-card">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted block mb-1.5">
                    {t.modalRoleLabel}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-ink">{project.role}</span>
                </div>
                <div className="p-4 rounded-2xl border border-ink/15 bg-butter/40">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted block mb-1.5">
                    {t.modalOutcomeLabel}
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-ink tabular-nums">
                    {project.outcome}
                  </span>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-ink/15 bg-cream-card flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    {t.modalHighlightsLabel}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted"
                    dir="ltr"
                  >
                    <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{project.url}</span>
                  </span>
                </div>
                <ul className="flex flex-col gap-2">
                  {project.highlights.map((item, index) => (
                    <li
                      key={index}
                      className="text-sm sm:text-[15px] text-ink flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="text-tangerine font-bold mt-0.5 shrink-0" aria-hidden="true">
                        ✦
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full border border-ink bg-cream-card text-ink text-sm font-semibold hover:bg-ink hover:text-cream transition-colors whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span>{t.liveWebsite}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-ink text-cream text-sm font-semibold hover:bg-tangerine transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {t.modalClose}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
