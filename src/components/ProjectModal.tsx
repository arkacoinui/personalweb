import React, { useEffect } from 'react';
import { Lock, X } from 'lucide-react';
import { TranslationDict } from '../data/portfolioData';

export interface ModalPayload {
  eyebrow: string;
  title: string;
  summary: string;
  role: string;
  outcome: string;
  url: string;
  highlights: string[];
}

interface ProjectModalProps {
  project: ModalPayload | null;
  t: TranslationDict;
  onClose: () => void;
}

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

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-surface/85 backdrop-blur-sm flex items-center justify-center p-gutter-md md:p-gutter-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-enter w-full max-w-2xl rounded-lg border border-outline bg-surface-container p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-gutter-md border-b border-outline pb-gutter-md">
          <div>
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant block mb-gutter-xs">
              {project.eyebrow}
            </span>
            <h3 id="modal-title" className="font-headline text-headline-md text-on-surface">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeModalAria}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline bg-surface-container-low text-on-surface hover:border-outline-strong hover:bg-surface-container-high transition-colors shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <p className="font-body text-body-lg text-on-surface-variant">{project.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="p-gutter-md rounded-DEFAULT border border-outline bg-surface-container-low">
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant block mb-gutter-xs">
                {t.modalRoleLabel}
              </span>
              <span className="font-body text-body-md text-on-surface">{project.role}</span>
            </div>
            <div className="p-gutter-md rounded-DEFAULT border border-outline bg-surface-container-low">
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant block mb-gutter-xs">
                {t.modalOutcomeLabel}
              </span>
              <span className="font-body text-body-md text-on-surface tabular-nums">
                {project.outcome}
              </span>
            </div>
          </div>

          <div className="p-gutter-md rounded-DEFAULT border border-outline bg-surface-container-low flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                {t.modalHighlightsLabel}
              </span>
              <span
                className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-on-surface-variant"
                dir="ltr"
              >
                <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{project.url}</span>
              </span>
            </div>
            <ul className="flex flex-col gap-gutter-xs">
              {project.highlights.map((item, index) => (
                <li
                  key={index}
                  className="font-body text-body-md text-on-surface flex items-start gap-gutter-sm"
                >
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-on-surface-variant shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex justify-end pt-gutter-sm">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {t.modalClose}
          </button>
        </div>
      </div>
    </div>
  );
};
