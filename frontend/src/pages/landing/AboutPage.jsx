
import {
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Target,
  Layers,
  Palette,
  MessageSquareText,
  Download,
  ArrowRight,
} from 'lucide-react';

const OBJECTIVES = [
  'Simplify social media content creation.',
  'Reduce manual design effort.',
  'Generate customized AI images.',
  'Reuse uploaded design templates.',
  'Automate captions and hashtags.',
  'Provide a centralized creative workspace.',
];

const IMPLEMENTED_FEATURES = [
  {
    title: 'Dual-Mode AI Image Generation',
    description:
      'Generate custom visuals either from a text-based Custom Design Prompt or guided by a saved Reference Image Template stored in PostgreSQL.',
    icon: Sparkles,
  },
  {
    title: 'Reusable Reference Image Templates',
    description:
      'Upload named reference images (with content type and binary persistence) so the AI follows your established color palette, layout, and typography style while rendering new topic text.',
    icon: Layers,
  },
  {
    title: 'Custom Visual Design Prompts',
    description:
      'Separate your visual styling instructions from your post content so you can apply consistent artistic styles across multiple topics.',
    icon: Palette,
  },
  {
    title: 'Vision-Powered Captions & Hashtags',
    description:
      'After rendering the image, a multimodal vision-language model analyzes both the generated graphic and your topic to produce a platform-tailored caption and three relevant hashtags.',
    icon: MessageSquareText,
  },
  {
    title: 'Multi-Platform Support & PNG Export',
    description:
      'Tailor posts for LinkedIn, Instagram, Facebook, YouTube Community, and X (Twitter), with instant clipboard copying and high-resolution PNG downloads.',
    icon: Download,
  },
];

const AboutPage = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 pt-12 pb-20 sm:px-6 lg:px-8">
      {/* Header & Project Introduction */}
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-300">
          <span>About the Platform</span>
        </span>
        <h1 className="mt-4 bg-linear-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          About FlareAI
        </h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
          FlareAI is an AI-powered social media post generation platform designed to simplify the process of creating professional social media content. It combines AI image generation, reusable design templates, custom visual prompts and intelligent caption generation in one creative workspace.
        </p>
      </section>

      {/* Problem Statement vs Our Solution */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="glass-panel rounded-2xl border border-red-500/20 p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 text-red-400">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-white">Problem Statement</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Creating professional social media posts manually requires time, graphic design skills and effort. Users often need separate tools for designing images, writing captions and generating hashtags.
          </p>
        </div>

        <div className="glass-panel solar-border-glow rounded-2xl p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-white">Our Solution</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            FlareAI brings these capabilities together in one platform. Users can enter their content, choose their preferred social media platform, customize their visual design and generate professional social media posts using AI.
          </p>
        </div>
      </section>

      {/* Project Objectives */}
      <section className="glass-panel rounded-3xl p-6 sm:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/15 text-violet-300">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Project Objectives
            </h2>
            <p className="text-xs text-zinc-400 sm:text-sm">
              Core goals guiding the design and engineering of FlareAI
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {OBJECTIVES.map((objective) => (
            <div
              key={objective}
              className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/35 p-4"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-400" />
              <span className="text-sm font-medium text-zinc-200">
                {objective}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Main Implemented Features */}
      <section className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Main Features
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            An accurate breakdown of what is built and running inside FlareAI
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {IMPLEMENTED_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="glass-panel rounded-2xl p-6 transition-colors hover:border-orange-500/35"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="pt-4 text-center">
          <button
            type="button"
            onClick={() => onNavigate('/studio')}
            className="group inline-flex items-center gap-2 rounded-2xl bg-linear-to-r from-amber-500 via-orange-500 to-orange-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:brightness-110"
          >
            <span>Try FlareAI Studio</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;