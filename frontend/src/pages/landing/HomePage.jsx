import { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Image as ImageIcon,
  Layers,
  Palette,
  MessageSquareText,
  Share2,
  MessagesSquare,
  Download,
  History,
  Briefcase,
  Camera,
  PlaySquare,
  AtSign,
  Hash,
  Wand2,
} from 'lucide-react';

const KEY_FEATURES = [
  {
    title: 'AI Image Generation',
    description:
      'Generate custom social media visuals using Cloudflare Workers AI and the FLUX.2 Klein 4B model tailored to your topic.',
    icon: Sparkles,
    accent: 'from-orange-500/20 to-amber-500/10 text-orange-400 border-orange-500/30',
  },
  {
    title: 'Reference Image Uploads',
    description:
      'Upload and reuse reference images to guide generated visuals with consistent layout, colors, and brand style.',
    icon: Layers,
    accent: 'from-blue-500/20 to-indigo-500/10 text-blue-400 border-blue-500/30',
  },
  {
    title: 'Custom Design Prompts',
    description:
      'Create, edit, select, and delete reusable custom design prompts to control lighting, mood, and visual composition.',
    icon: Palette,
    accent: 'from-violet-500/20 to-purple-500/10 text-violet-400 border-violet-500/30',
  },
  {
    title: 'Post Descriptions & Hashtags',
    description:
      'Generate social media post descriptions, captions, and relevant hashtags using Llama 3.2 11B Vision Instruct.',
    icon: MessageSquareText,
    accent: 'from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/30',
  },
  {
    title: 'Multiple Social Platforms',
    description:
      'Support LinkedIn, Instagram, Facebook, YouTube Community, and X (Twitter) in one unified workflow.',
    icon: Share2,
    accent: 'from-blue-500/20 to-cyan-500/10 text-blue-400 border-blue-500/30',
  },
  {
    title: 'Conversation History & Deletion',
    description:
      'Create, rename, switch, and delete complete conversations along with their associated generated images.',
    icon: MessagesSquare,
    accent: 'from-violet-500/20 to-fuchsia-500/10 text-violet-400 border-violet-500/30',
  },
  {
    title: 'Image Downloads',
    description:
      'Retrieve generated PNG images stored in Cloudinary through Spring Boot REST APIs and download them at full quality.',
    icon: Download,
    accent: 'from-orange-500/20 to-red-500/10 text-orange-400 border-orange-500/30',
  },
  {
    title: 'Individual Image Deletion',
    description:
      'Review conversation-based image history and delete individual generated images from both Cloudinary and Supabase PostgreSQL.',
    icon: History,
    accent: 'from-indigo-500/20 to-blue-500/10 text-indigo-400 border-indigo-500/30',
  },
];

const PREVIEW_PLATFORMS = [
  { name: 'LinkedIn', icon: Briefcase, tag: 'Professional Tech Post' },
  { name: 'Instagram', icon: Camera, tag: 'Visual Carousel Card' },
  { name: 'YouTube', icon: PlaySquare, tag: 'Community Update' },
  { name: 'X (Twitter)', icon: AtSign, tag: 'Developer Thread Graphic' },
];

const HomePage = ({ onNavigate }) => {
  const [selectedPreviewTab, setSelectedPreviewTab] = useState('LinkedIn');

  return (
    <div className="space-y-24 pb-20">
      {/* HERO SECTION */}
      <section className="relative pt-12 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            {/* Eyebrow Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold text-orange-300 shadow-sm shadow-orange-500/10">
              <Sparkles className="h-3.5 w-3.5 text-orange-400" />
              <span>FlareAI • AI Social Media Creative Studio</span>
            </div>

            {/* Main Heading */}
            <h1 className="bg-linear-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
              AI-Powered Social Media Content &amp; Visual Generation Platform
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              FlareAI is an AI-powered platform that simplifies social media content creation by generating creative visuals, post descriptions, captions, and relevant hashtags from user-provided topics and design preferences.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/studio')}
                className="group flex items-center gap-2.5 rounded-2xl bg-linear-to-r from-amber-500 via-orange-500 to-orange-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-orange-500/25 transition-all hover:scale-[1.02] hover:brightness-110 sm:text-base"
              >
                <span>Explore Studio</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="rounded-2xl border border-white/15 bg-white/4 px-7 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-md transition-all hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-white sm:text-base"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* HERO VISUAL: Interactive Workspace Concept Illustration (CSS/UI Component) */}
          <div className="mx-auto mt-14 max-w-5xl">
            <div className="glass-panel solar-border-glow overflow-hidden rounded-3xl p-4 sm:p-6">
              {/* Top Interactive Workspace Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                  </div>
                  <span className="text-xs font-semibold tracking-wide text-zinc-300">
                    FlareAI Creative Workspace — Interactive Concept Preview
                  </span>
                </div>

                {/* Platform Switcher Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {PREVIEW_PLATFORMS.map((item) => {
                    const Icon = item.icon;
                    const active = selectedPreviewTab === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setSelectedPreviewTab(item.name)}
                        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                          active
                            ? 'border border-orange-500/50 bg-orange-500/20 text-orange-200'
                            : 'border border-white/10 bg-white/3 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3-Column Visual Workspace Composition */}
              <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
                {/* Left Column: Prompt & Template Controls */}
                <div className="space-y-3.5 lg:col-span-4">
                  <div className="rounded-2xl border border-white/8 bg-black/45 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-orange-300">
                      <Wand2 className="h-3.5 w-3.5" />
                      <span>Post Content Input</span>
                    </div>
                    <p className="mt-2 rounded-xl border border-white/6 bg-white/2 p-3 text-xs leading-relaxed text-zinc-200">
                      "Explain the four types of inheritance in Java with clear visual hierarchy."
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blue-500/25 bg-blue-950/15 p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-blue-300">
                      <span className="flex items-center gap-1.5">
                        <Layers className="h-3.5 w-3.5" />
                        <span>Design Guidance</span>
                      </span>
                      <span className="rounded-md bg-blue-500/20 px-2 py-0.5 text-[10px]">
                        Template Active
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div className="rounded-lg border border-orange-500/40 bg-linear-to-br from-orange-500/20 to-amber-500/5 p-2.5">
                        <div className="h-2 w-10 rounded bg-orange-400/70" />
                        <p className="mt-2 text-[11px] font-medium text-white">
                          Solar Dark Grid
                        </p>
                      </div>
                      <div className="rounded-lg border border-violet-500/30 bg-linear-to-br from-violet-500/15 to-blue-500/10 p-2.5">
                        <div className="h-2 w-10 rounded bg-violet-400/70" />
                        <p className="mt-2 text-[11px] font-medium text-zinc-300">
                          Cyber Blueprint
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center Column: AI-Generated Visual Artwork Representation */}
                <div className="lg:col-span-4">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-orange-500/35 bg-linear-to-b from-[#12141f] via-[#0b0d14] to-[#160d08] p-4 shadow-inner">
                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span className="flex items-center gap-1.5 font-medium text-orange-300">
                        <ImageIcon className="h-3.5 w-3.5" />
                        <span>Generated Post Graphic</span>
                      </span>
                      <span className="rounded bg-white/5 px-2 py-0.5 text-[10px]">
                        {selectedPreviewTab} • PNG
                      </span>
                    </div>

                    {/* Stylized Visual Graphic Card */}
                    <div className="my-4 rounded-xl border border-white/10 bg-black/60 p-4 text-center">
                      <span className="inline-block rounded-full border border-violet-400/30 bg-violet-500/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-violet-300 uppercase">
                        Java OOP Architecture
                      </span>
                      <h3 className="mt-2.5 text-sm font-bold text-white">
                        4 Types of Inheritance in Java
                      </h3>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-left text-[11px]">
                        <div className="rounded-lg border border-orange-500/30 bg-orange-500/10 px-2.5 py-1.5 text-orange-200">
                          01. Single
                        </div>
                        <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1.5 text-blue-200">
                          02. Multilevel
                        </div>
                        <div className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1.5 text-violet-200">
                          03. Hierarchical
                        </div>
                        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-amber-200">
                          04. Multiple (Interface)
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span>Ready for PNG Download</span>
                      <span className="font-medium text-orange-400">1024 × 1024</span>
                    </div>
                  </div>
                </div>

                {/* Right Column: AI Caption & 3 Hashtags */}
                <div className="flex flex-col justify-between space-y-3.5 lg:col-span-4">
                  <div className="rounded-2xl border border-white/8 bg-black/45 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-violet-300">
                      <MessageSquareText className="h-3.5 w-3.5" />
                      <span>AI Post Description &amp; Caption</span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-300">
                      Mastering Object-Oriented Programming in Java starts with understanding how classes share behavior. Explore Single, Multilevel, Hierarchical, and Interface-based Multiple Inheritance for clean backend architecture.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/8 bg-black/45 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-orange-300">
                      <Hash className="h-3.5 w-3.5" />
                      <span>Relevant Topic Hashtags</span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <span className="rounded-lg border border-orange-500/30 bg-orange-500/15 px-2.5 py-1 text-xs font-medium text-orange-200">
                        #JavaProgramming
                      </span>
                      <span className="rounded-lg border border-blue-500/30 bg-blue-500/15 px-2.5 py-1 text-xs font-medium text-blue-200">
                        #SoftwareEngineering
                      </span>
                      <span className="rounded-lg border border-violet-500/30 bg-violet-500/15 px-2.5 py-1 text-xs font-medium text-violet-200">
                        #ObjectOrientedDesign
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY FEATURES SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold tracking-wider text-orange-400 uppercase">
            Platform Capabilities
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything You Need to Create Social Posts Faster
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Built with React.js, Spring Boot, Cloudflare Workers AI, Cloudinary image storage, and Supabase PostgreSQL metadata persistence.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="glass-panel group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border bg-linear-to-br ${feature.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white group-hover:text-orange-200">
                  {feature.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel solar-border-glow relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl" />

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Create Something Amazing?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-zinc-300">
            Bring your ideas to life with FlareAI.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onNavigate('/studio')}
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-linear-to-r from-amber-500 via-orange-500 to-orange-600 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-orange-500/25 transition-all hover:scale-[1.02] hover:brightness-110 sm:text-base"
            >
              <span>Explore FlareAI Studio</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;