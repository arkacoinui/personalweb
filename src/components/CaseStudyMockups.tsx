import React from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { CaseStudyId } from '../data/portfolioData';

const BrowserFrame: React.FC<{
  url: string;
  children: React.ReactNode;
}> = ({ url, children }) => (
  <div
    className="rounded-2xl border border-ink/80 bg-stage-dark text-cream shadow-xl overflow-hidden w-full"
    dir="ltr"
  >
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-stage-border bg-stage-panel">
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
      </div>
      <span className="font-mono text-[11px] text-white/65 truncate px-2">{url}</span>
      <Lock className="w-3.5 h-3.5 text-white/45 shrink-0" aria-hidden="true" />
    </div>
    <div>{children}</div>
  </div>
);

const ProjectVideoShowcase: React.FC<{
  url: string;
  videoSrc: string;
  liveUrl: string;
  livePreviewLabel: string;
}> = ({ url, videoSrc, liveUrl, livePreviewLabel }) => {
  return (
    <div data-cursor="case-study" className="w-full">
      <BrowserFrame url={url}>
        <div className="group relative w-full aspect-video bg-stage-dark overflow-hidden">
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] will-change-transform"
          />

          {/* Subtle Hover Overlay with Live Preview Link */}
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="case-study"
            className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 focus-visible:bg-ink/35 transition-colors duration-200 flex items-end justify-end p-4 sm:p-6 focus-visible:outline-none"
            aria-label={`${livePreviewLabel} — ${url}`}
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cream/95 text-ink border border-ink/20 shadow-lg text-xs sm:text-sm font-semibold opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200 hover:bg-tangerine hover:text-cream hover:border-tangerine">
              <span>{livePreviewLabel}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </span>
          </a>
        </div>
      </BrowserFrame>
    </div>
  );
};

const DEFAULT_MEDIA: Record<CaseStudyId, { videoSrc: string; liveUrl: string }> = {
  varniko: { videoSrc: '/projects/varniko.mp4', liveUrl: 'https://varnikoai.ir' },
  joorabchian: { videoSrc: '/projects/joorabchian.mp4', liveUrl: 'https://joorabchian.com' },
  newmaaw: { videoSrc: '/projects/newmaaw.mp4', liveUrl: 'https://newmaaw.ir' },
  xtudio: { videoSrc: '/projects/xtudio.mp4', liveUrl: 'https://xtudioai.com' },
};

export const CaseStudyMockup: React.FC<{
  id: CaseStudyId;
  url: string;
  videoSrc?: string;
  liveUrl?: string;
  livePreviewLabel?: string;
}> = ({ id, url, videoSrc, liveUrl, livePreviewLabel = 'Live Preview' }) => {
  const fallback = DEFAULT_MEDIA[id];

  return (
    <ProjectVideoShowcase
      url={url}
      videoSrc={videoSrc ?? fallback.videoSrc}
      liveUrl={liveUrl ?? fallback.liveUrl}
      livePreviewLabel={livePreviewLabel}
    />
  );
};
