import { useState, useEffect } from 'react';
import { Sparkles, Check } from 'lucide-react';

const GENERATION_STAGES = [
  {
    label: 'Analyzing your content',
    detail: 'Understanding key concepts and visual hierarchy',
    delayMs: 2200,
  },
  {
    label: 'Generating AI image',
    detail: 'Rendering high-contrast layout and artwork',
    delayMs: 5500,
  },
  {
    label: 'Preparing caption and hashtags',
    detail: 'Crafting platform-ready copy and tags',
    delayMs: 9000,
  },
  {
    label: 'Completing your post',
    detail: 'Finalizing output from FlareAI',
    delayMs: null,
  },
];

const GenerationLoader = ({ platform, designMode }) => {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const timers = [];

    GENERATION_STAGES.forEach((stage, idx) => {
      if (stage.delayMs !== null) {
        const timer = setTimeout(() => {
          setStageIndex(idx + 1);
        }, stage.delayMs);
        timers.push(timer);
      }
    });

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const currentStage = GENERATION_STAGES[stageIndex] || GENERATION_STAGES[0];

  return (
    <div className="flex justify-start">
      <div
        role="status"
        aria-live="polite"
        className="glass-panel solar-border-glow solar-fade-in w-full max-w-2xl overflow-hidden rounded-2xl shadow-xl"
      >
        {/* Card Header matching generated post card */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 animate-pulse text-orange-400" />
            <span className="text-xs font-semibold text-white">
              FlareAI
            </span>
            {platform && (
              <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-[11px] font-medium text-orange-300">
                {platform}
              </span>
            )}
          </div>

          <span className="flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-200">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-orange-400" />
            <span>Creating</span>
          </span>
        </div>

        {/* Center Animated AI Visual Canvas */}
        <div className="bg-black/50 p-4">
          <div className="relative flex min-h-56 flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-zinc-950/90 px-4 py-8 text-center sm:min-h-64 sm:px-8">
            {/* Ambient Solar Flare Radial Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.16)_0%,rgba(234,88,12,0.05)_42%,transparent_72%)]"
            />

            {/* Diagonal Light Sweep */}
            <div
              aria-hidden="true"
              className="solar-canvas-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-orange-400/[0.07] to-transparent"
            />

            {/* Centered Animated Sparkle Core */}
            <div className="relative mb-5 flex h-20 w-20 items-center justify-center">
              {/* Outer pulsing halo */}
              <div className="absolute inset-0 animate-pulse rounded-full bg-orange-500/20 blur-md" />

              {/* Rotating orbital ring */}
              <div className="solar-orbit-spin absolute inset-1 rounded-full border border-transparent border-t-amber-400/80 border-r-orange-500/40" />

              {/* Inner ring */}
              <div className="absolute inset-2.5 rounded-full border border-orange-500/25 bg-black/70" />

              {/* Glowing Sparkle Core */}
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-amber-400 via-orange-500 to-orange-600 shadow-lg shadow-orange-500/35">
                <Sparkles className="h-5 w-5 animate-pulse text-white" />
              </div>
            </div>

            {/* Smoothly Transitioning Stage Title & Subtitle */}
            <div key={stageIndex} className="solar-fade-in relative max-w-md">
              <p className="bg-linear-to-r from-white via-orange-100 to-orange-300 bg-clip-text text-sm font-semibold text-transparent sm:text-base">
                {currentStage.label}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                {stageIndex === 1 && designMode === 'reference'
                  ? 'Applying your reference template style and layout'
                  : currentStage.detail}
              </p>
            </div>

            {/* Smooth Indeterminate Progress Track (time/visual only, no fake %) */}
            <div className="relative mt-5 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-white/[0.08]">
              <div className="solar-indeterminate-bar h-full rounded-full bg-linear-to-r from-amber-400 via-orange-500 to-amber-300 shadow-[0_0_12px_rgba(249,115,22,0.75)]" />
            </div>

            {/* Responsive Stage Pills */}
            <div className="relative mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {GENERATION_STAGES.map((stage, idx) => {
                const isCompleted = idx < stageIndex;
                const isActive = idx === stageIndex;

                return (
                  <span
                    key={stage.label}
                    className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-medium transition-all duration-300 sm:text-[11px] ${
                      isActive
                        ? 'border-orange-500/50 bg-orange-500/15 text-orange-200 shadow-sm shadow-orange-500/20'
                        : isCompleted
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                          : 'border-white/[0.07] bg-white/[0.02] text-zinc-500'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive
                            ? 'animate-pulse bg-orange-400'
                            : 'bg-zinc-600'
                        }`}
                      />
                    )}
                    <span className="truncate">{stage.label}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerationLoader;
