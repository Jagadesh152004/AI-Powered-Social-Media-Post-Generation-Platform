
import {
  Sparkles,
  Settings,
  MessageSquare,
  Download,
  Palette,
  ArrowRight,
  Layers,
} from 'lucide-react';

const HelpGuide = ({ onStartCreating, onOpenSettings }) => {
  const steps = [
    {
      step: '01',
      title: 'Choose Your Social Platform',
      description:
        'Open Studio Settings to select your target network—LinkedIn, Instagram, Facebook, YouTube, or X (Twitter)—so visuals, captions, and hashtags match your audience.',
      icon: Settings,
    },
    {
      step: '02',
      title: 'Pick Custom Design or Reference Template',
      description:
        'Describe your visual style (colors, lighting, layout) in Custom Design mode, or upload a named Reference Image Template to reuse a consistent brand look across new topics.',
      icon: Palette,
    },
    {
      step: '03',
      title: 'Enter Your Post Topic in Chat Studio',
      description:
        'Type the message or concept you want communicated in your post—for example, "Explain the four types of inheritance in Java"—and click Generate AI Post.',
      icon: MessageSquare,
    },
    {
      step: '04',
      title: 'Download & Share Your Post',
      description:
        'Once generation finishes, download your high-resolution social graphic and copy the tailored caption and hashtags with a single click.',
      icon: Download,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-2 pb-10">
      {/* Hero Banner */}
      <div className="glass-panel solar-border-glow rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-orange-400 uppercase">
          <Sparkles className="h-4 w-4" />
          <span>Getting Started</span>
        </div>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          How FlareAI Works
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Turn simple ideas into ready-to-publish social media graphics, captions, and hashtags in seconds—guided by your custom visual style or reusable design templates.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={onStartCreating}
            className="flex items-center gap-2 rounded-xl bg-linear-to-r from-amber-500 to-orange-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-orange-500/25 hover:brightness-110 sm:text-sm"
          >
            <span>Go to Chat Studio</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={onOpenSettings}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-200 hover:border-orange-500/40 hover:text-white sm:text-sm"
          >
            <Settings className="h-4 w-4 text-orange-400" />
            <span>Open Studio Settings</span>
          </button>
        </div>
      </div>

      {/* 4-Step Workflow Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {steps.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="glass-panel rounded-2xl p-5 transition-colors hover:border-orange-500/30"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-bold text-orange-400/70">
                  STEP {item.step}
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Design Mode Tips */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-2.5">
          <Layers className="h-5 w-5 text-orange-400" />
          <h3 className="text-base font-semibold text-white">
            Tips for Best Results
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 text-xs leading-relaxed text-zinc-300 sm:grid-cols-2 sm:text-sm">
          <div className="rounded-xl border border-white/6 bg-black/35 p-4">
            <p className="font-semibold text-orange-300">
              Keep Content & Style Separate
            </p>
            <p className="mt-1 text-zinc-400">
              Put the text or topic you want shown inside the graphic in your chat prompt, and describe colors, mood, and layout inside Studio Settings.
            </p>
          </div>
          <div className="rounded-xl border border-white/6 bg-black/35 p-4">
            <p className="font-semibold text-orange-300">
              Save Reusable Brand Templates
            </p>
            <p className="mt-1 text-zinc-400">
              Name your uploaded reference images clearly (such as "LinkedIn Java Template") so you can switch styles across campaigns effortlessly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpGuide;