import React, { useState } from 'react';
import { CaseStudyId, Language } from '../data/portfolioData';

interface MockupProps {
  lang: Language;
}

const VarnikoMockup: React.FC<MockupProps> = () => {
  const [selectedItem, setSelectedItem] = useState<'spec' | 'codegen' | 'token'>('spec');

  const items = [
    {
      id: 'spec' as const,
      title: 'AI Spec Engine',
      status: 'In Progress • 84%',
      statusClass: 'text-on-surface-variant',
      bars: ['h-8', 'h-12', 'h-10', 'h-16', 'h-20'],
      velocity: '+42%',
      components: '128',
      buildTime: '1.4s',
      badge: 'v2.4 LIVE',
    },
    {
      id: 'codegen' as const,
      title: 'React Codegen',
      status: 'Shipped',
      statusClass: 'text-accent-emerald',
      bars: ['h-10', 'h-16', 'h-14', 'h-20', 'h-20'],
      velocity: '+58%',
      components: '94',
      buildTime: '1.1s',
      badge: 'PRODUCTION',
    },
    {
      id: 'token' as const,
      title: 'Token Sync',
      status: 'Queued',
      statusClass: 'text-on-surface-variant',
      bars: ['h-6', 'h-8', 'h-12', 'h-14', 'h-16'],
      velocity: '+29%',
      components: '64',
      buildTime: '0.9s',
      badge: 'NEXT SPRINT',
    },
  ];

  const active = items.find((i) => i.id === selectedItem) ?? items[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md" dir="ltr">
      <div className="md:col-span-4 rounded-DEFAULT border border-outline bg-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface">
            <span className="w-2 h-2 rounded-full bg-accent-indigo" aria-hidden="true" />
            <span>ROADMAP</span>
          </span>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">Q2</span>
        </div>

        {items.map((item) => {
          const isSelected = item.id === selectedItem;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item.id)}
              aria-pressed={isSelected}
              className={`w-full text-left p-gutter-sm rounded-sm border transition-colors duration-state-change ease-state-change cursor-pointer ${
                isSelected
                  ? 'bg-surface-container-high border-accent-indigo'
                  : 'bg-surface-container border-outline hover:border-outline-strong'
              }`}
            >
              <div className="font-label text-label-lg text-on-surface">{item.title}</div>
              <div className={`font-mono text-mono-sm mt-gutter-xs ${item.statusClass}`}>
                {item.status}
              </div>
            </button>
          );
        })}
      </div>

      <div className="md:col-span-8 rounded-DEFAULT border border-outline bg-surface-container-low p-gutter-md flex flex-col justify-between gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-sm">
          <span className="font-title text-title-md text-on-surface">Prompt-to-UI Workspace</span>
          <span className="px-gutter-sm py-gutter-xs rounded-full bg-accent-indigo text-on-accent-indigo font-mono text-mono-sm whitespace-nowrap shrink-0">
            {active.badge}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-gutter-sm">
          <div className="p-gutter-sm rounded-sm border border-outline bg-surface">
            <div className="font-mono text-mono-sm text-on-surface-variant">VELOCITY</div>
            <div className="font-headline text-headline-md text-on-surface tabular-nums mt-gutter-xs">
              {active.velocity}
            </div>
          </div>
          <div className="p-gutter-sm rounded-sm border border-outline bg-surface">
            <div className="font-mono text-mono-sm text-on-surface-variant">COMPONENTS</div>
            <div className="font-headline text-headline-md text-on-surface tabular-nums mt-gutter-xs">
              {active.components}
            </div>
          </div>
          <div className="p-gutter-sm rounded-sm border border-outline bg-surface">
            <div className="font-mono text-mono-sm text-on-surface-variant">BUILD TIME</div>
            <div className="font-headline text-headline-md text-on-surface tabular-nums mt-gutter-xs">
              {active.buildTime}
            </div>
          </div>
        </div>

        <div className="h-24 rounded-sm border border-outline bg-surface p-gutter-sm flex items-end gap-gutter-xs">
          {active.bars.map((heightClass, index) => {
            const opacities = [
              'bg-accent-indigo/30',
              'bg-accent-indigo/50',
              'bg-accent-indigo/70',
              'bg-accent-indigo/80',
              'bg-accent-indigo',
            ];
            return (
              <div
                key={index}
                className={`flex-1 ${opacities[index]} rounded-sm ${heightClass} transition-all duration-300 ease-out`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

const TradersMaverickMockup: React.FC<MockupProps> = () => {
  const [selectedSide, setSelectedSide] = useState<'buy' | 'sell'>('buy');
  const [selectedPrice, setSelectedPrice] = useState('89,420');

  const asks = [
    { price: '89,425', size: '0.42' },
    { price: '89,420', size: '1.18' },
  ];
  const bids = [
    { price: '89,410', size: '0.85' },
    { price: '89,405', size: '2.10' },
  ];

  const bars = [
    { height: 'h-14', color: 'bg-accent-emerald/40' },
    { height: 'h-10', color: 'bg-outline-strong' },
    { height: 'h-20', color: 'bg-accent-emerald/60' },
    { height: 'h-24', color: 'bg-accent-emerald/80' },
    { height: 'h-16', color: 'bg-outline-strong' },
    { height: 'h-28', color: 'bg-accent-emerald' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md" dir="ltr">
      <div className="md:col-span-8 rounded-DEFAULT border border-outline bg-surface-container-low p-gutter-md flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-title text-title-md text-on-surface">BTC / EUR</span>
            <span className="font-mono text-mono-sm text-accent-emerald tabular-nums">+3.84%</span>
          </div>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            €{selectedPrice}.50
          </span>
        </div>

        <div className="h-36 rounded-sm border border-outline bg-surface p-gutter-md flex items-end gap-gutter-sm">
          {bars.map((bar, idx) => (
            <div key={idx} className={`flex-1 ${bar.color} rounded-sm ${bar.height}`} />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-gutter-sm">
          <button
            type="button"
            onClick={() => setSelectedSide('buy')}
            aria-pressed={selectedSide === 'buy'}
            className={`p-gutter-sm rounded-sm text-center font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer ${
              selectedSide === 'buy'
                ? 'bg-accent-emerald text-on-accent-emerald'
                : 'border border-outline bg-surface text-on-surface hover:border-outline-strong'
            }`}
          >
            BUY LONG
          </button>
          <button
            type="button"
            onClick={() => setSelectedSide('sell')}
            aria-pressed={selectedSide === 'sell'}
            className={`p-gutter-sm rounded-sm text-center font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer ${
              selectedSide === 'sell'
                ? 'bg-primary text-on-primary'
                : 'border border-outline bg-surface text-on-surface hover:border-outline-strong'
            }`}
          >
            SELL SHORT
          </button>
        </div>
      </div>

      <div className="md:col-span-4 rounded-DEFAULT border border-outline bg-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
        <span className="font-mono text-mono-sm text-on-surface-variant">ORDER BOOK</span>
        {asks.map((row) => (
          <button
            key={row.price}
            type="button"
            onClick={() => setSelectedPrice(row.price)}
            className={`flex justify-between font-mono text-mono-sm tabular-nums px-1.5 py-1 rounded-sm transition-colors cursor-pointer ${
              selectedPrice === row.price
                ? 'bg-surface-container-high text-accent-emerald'
                : 'text-accent-emerald hover:bg-surface-container'
            }`}
          >
            <span>{row.price}</span>
            <span>{row.size}</span>
          </button>
        ))}

        <div className="border-y border-outline py-gutter-xs flex justify-between font-mono text-mono-sm text-on-surface tabular-nums px-1.5">
          <span>SPREAD</span>
          <span>0.01%</span>
        </div>

        {bids.map((row) => (
          <button
            key={row.price}
            type="button"
            onClick={() => setSelectedPrice(row.price)}
            className={`flex justify-between font-mono text-mono-sm tabular-nums px-1.5 py-1 rounded-sm transition-colors cursor-pointer ${
              selectedPrice === row.price
                ? 'bg-surface-container-high text-on-surface'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <span>{row.price}</span>
            <span>{row.size}</span>
          </button>
        ))}

        <div className="mt-auto pt-gutter-xs border-t border-outline flex justify-between font-mono text-mono-sm text-on-surface-variant tabular-nums">
          <span>MODE</span>
          <span className="text-on-surface">{selectedSide === 'buy' ? 'LONG' : 'SHORT'}</span>
        </div>
      </div>
    </div>
  );
};

const NewmaawMockup: React.FC<MockupProps> = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex flex-col gap-gutter-md" dir="ltr">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <div className="p-gutter-md rounded-DEFAULT border border-outline bg-surface-container-low">
          <span className="font-mono text-mono-sm text-on-surface-variant">HERD STATUS</span>
          <div className="font-headline text-headline-md text-on-surface tabular-nums mt-gutter-xs">
            1,240
          </div>
          <span className="font-mono text-mono-sm text-accent-amber">98.4% Healthy</span>
        </div>
        <div className="p-gutter-md rounded-DEFAULT border border-outline bg-surface-container-low">
          <span className="font-mono text-mono-sm text-on-surface-variant">DAILY FEED</span>
          <div className="font-headline text-headline-md text-on-surface tabular-nums mt-gutter-xs">
            4.8 Tons
          </div>
          <span className="font-mono text-mono-sm text-on-surface-variant">On Schedule</span>
        </div>
        <div className="p-gutter-md rounded-DEFAULT border border-outline bg-surface-container-low">
          <span className="font-mono text-mono-sm text-on-surface-variant">ALERTS</span>
          <div className="font-headline text-headline-md text-accent-amber tabular-nums mt-gutter-xs">
            {checked ? '1 Active' : '2 Active'}
          </div>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            {checked ? 'Barn B4 Logged' : 'Barn B4'}
          </span>
        </div>
      </div>

      <div className="rounded-DEFAULT border border-outline bg-surface-container-low p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <div className="font-title text-title-md text-on-surface">
            Morning Inspection Checklist
          </div>
          <div className="font-body text-body-md text-on-surface-variant">
            {checked
              ? 'Inspection recorded for Barn B4 at 07:15 AM'
              : 'Large tap targets & clear status contrast for field tablets'}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setChecked((prev) => !prev)}
          className={`px-gutter-md py-gutter-sm rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
            checked
              ? 'border border-accent-emerald bg-surface text-accent-emerald'
              : 'bg-accent-amber text-on-accent-amber hover:opacity-90'
          }`}
        >
          {checked ? 'Check Logged' : 'Log Check'}
        </button>
      </div>
    </div>
  );
};

const XtudioMockup: React.FC<MockupProps> = () => {
  const [ratio, setRatio] = useState('16:9');
  const [selectedSeed, setSelectedSeed] = useState(1);
  const [progress, setProgress] = useState(72);

  const presets = ['16:9', 'RAW', 'v4.2'];
  const seeds = [
    { label: 'SEED #8841' },
    { label: 'SELECTED' },
    { label: 'SEED #8843' },
    { label: `RENDERING ${progress}%` },
  ];

  const handleGenerate = () => {
    setProgress((prev) => (prev >= 100 ? 72 : Math.min(100, prev + 14)));
    setSelectedSeed((prev) => (prev + 1) % 3);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md" dir="ltr">
      <div className="md:col-span-5 rounded-DEFAULT border border-outline bg-surface-container-low p-gutter-md flex flex-col justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-on-surface">PROMPT COMPOSER</span>
          <div className="p-gutter-sm rounded-sm border border-outline bg-surface font-body text-body-md text-on-surface-variant">
            Editorial dark portrait, rim lighting, 85mm lens...
          </div>
          <div className="flex gap-gutter-xs flex-wrap">
            {presets.map((preset) => {
              const isActive = preset === ratio || (preset !== '16:9' && preset === 'RAW');
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRatio(preset)}
                  className={`px-gutter-sm py-gutter-xs rounded-full border font-mono text-mono-sm transition-colors cursor-pointer ${
                    ratio === preset
                      ? 'border-accent-violet bg-surface-container-high text-on-surface'
                      : isActive
                        ? 'border-outline bg-surface text-on-surface hover:border-outline-strong'
                        : 'border-outline bg-surface text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          className="p-gutter-sm rounded-full bg-accent-violet text-on-accent-violet text-center font-label text-label-lg transition-transform duration-state-change ease-state-change hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
        >
          Generate 4x
        </button>
      </div>

      <div className="md:col-span-7 grid grid-cols-2 gap-gutter-sm">
        {seeds.map((seed, index) => {
          const isSelected = selectedSeed === index;
          const isRendering = index === 3;
          return (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedSeed(index)}
              className={`h-32 rounded-DEFAULT border flex items-end justify-between p-gutter-sm text-left transition-colors duration-state-change ease-state-change cursor-pointer ${
                isSelected
                  ? 'border-accent-violet bg-surface-container-high'
                  : isRendering
                    ? 'border-outline bg-surface-container-low hover:border-outline-strong'
                    : 'border-outline bg-surface-container-high/70 hover:border-outline-strong'
              }`}
            >
              <span
                className={`font-mono text-mono-sm ${
                  isSelected ? 'text-on-surface' : 'text-on-surface-variant'
                }`}
              >
                {isSelected ? 'SELECTED' : seed.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const CaseStudyMockup: React.FC<{ id: CaseStudyId; lang: Language }> = ({ id, lang }) => {
  switch (id) {
    case 'varniko':
      return <VarnikoMockup lang={lang} />;
    case 'tradersmaverick':
      return <TradersMaverickMockup lang={lang} />;
    case 'newmaaw':
      return <NewmaawMockup lang={lang} />;
    case 'xtudio':
      return <XtudioMockup lang={lang} />;
  }
};
