
import {
  MessagesSquare,
  FileText,
  Share2,
  Palette,
  Image as ImageIcon,
  Cpu,
  MessageSquareText,
  Database,
  Download,
  ArrowRight,
} from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Step 1 – Start a Conversation',
    description:
      'Users create a new conversation or open an existing conversation from the studio sidebar.',
    icon: MessagesSquare,
    accent: 'border-orange-500/40 bg-orange-500/15 text-orange-300',
  },
  {
    number: '02',
    title: 'Step 2 – Enter Post Content',
    description:
      'Users enter their topic, explanation or social media content that should be communicated inside the post.',
    icon: FileText,
    accent: 'border-blue-500/40 bg-blue-500/15 text-blue-300',
  },
  {
    number: '03',
    title: 'Step 3 – Select Social Media Platform',
    description:
      'Users select their preferred platform so the visual layout and copy match the target audience.',
    platforms: [
      'LinkedIn',
      'Instagram',
      'Facebook',
      'YouTube Community',
      'X (Twitter)',
    ],
    icon: Share2,
    accent: 'border-violet-500/40 bg-violet-500/15 text-violet-300',
  },
  {
    number: '04',
    title: 'Step 4 – Choose Visual Design',
    description:
      'Reference Image Templates and Custom Design Prompts are separate features. Users choose one of two distinct visual design modes:',
    isDesignSplit: true,
    icon: Palette,
    accent: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
  },
  {
    number: '05',
    title: 'Step 5 – AI Image Generation',
    description:
      'The backend communicates with Cloudflare Workers AI. The FLUX.2 Klein 4B model generates the social media image using the user’s content and selected design instructions.',
    icon: Cpu,
    accent: 'border-orange-500/40 bg-orange-500/15 text-orange-300',
  },
  {
    number: '06',
    title: 'Step 6 – Caption and Hashtag Generation',
    description:
      'The caption generation service analyzes the generated image and original topic to generate a relevant caption following platform-specific content limits and exactly three relevant hashtags.',
    icon: MessageSquareText,
    accent: 'border-blue-500/40 bg-blue-500/15 text-blue-300',
  },
  {
    number: '07',
    title: 'Step 7 – Save and Retrieve',
    description:
      'Generated images, prompts, captions, and hashtags are stored in PostgreSQL through the existing backend functionality for instant retrieval.',
    icon: Database,
    accent: 'border-violet-500/40 bg-violet-500/15 text-violet-300',
  },
  {
    number: '08',
    title: 'Step 8 – View and Download',
    description:
      'Users can view generated images, retrieve previous posts, copy captions and hashtags, download PNG images, and reopen previous conversations.',
    icon: Download,
    accent: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
  },
];

const WorkflowPage = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-5xl space-y-14 px-4 pt-12 pb-20 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-300">
          End-to-End Pipeline
        </span>
        <h1 className="mt-4 bg-linear-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          How FlareAI Works
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Follow the 8-step creative pipeline from entering your post topic to downloading ready-to-share PNG graphics, captions, and hashtags.
        </p>
      </div>

      {/* Connected Timeline */}
      <div className="relative space-y-6 before:absolute before:top-6 before:bottom-6 before:left-6 before:w-px before:bg-linear-to-b before:from-orange-500/60 before:via-blue-500/40 before:to-violet-500/40 sm:before:left-8">
        {WORKFLOW_STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.number} className="relative flex gap-4 sm:gap-6">
              {/* Step Node */}
              <div
                className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-md sm:h-16 sm:w-16 ${step.accent}`}
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              {/* Step Content Card */}
              <div className="glass-panel flex-1 rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-white sm:text-lg">
                    {step.title}
                  </h2>
                  <span className="rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-xs font-semibold text-zinc-400">
                    STAGE {step.number}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {step.description}
                </p>

                {/* Platform Pills for Step 3 */}
                {step.platforms && (
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {step.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                )}

                {/* Option A vs Option B Split for Step 4 */}
                {step.isDesignSplit && (
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-orange-500/30 bg-orange-500/6 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-orange-300 uppercase">
                        <ImageIcon className="h-4 w-4" />
                        <span>Option A – Reference Image Template</span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-zinc-300">
                        <li>• Select a previously uploaded reference image.</li>
                        <li>• The AI uses the reference as visual guidance.</li>
                        <li>
                          • Follows the design&apos;s layout, colors, typography style and composition.
                        </li>
                        <li>• Uses the user&apos;s new content.</li>
                      </ul>
                    </div>

                    <div className="rounded-xl border border-blue-500/30 bg-blue-500/6 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-blue-300 uppercase">
                        <Palette className="h-4 w-4" />
                        <span>Option B – Custom Design Prompt</span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-zinc-300">
                        <li>
                          • Users select an existing custom design prompt or create their own.
                        </li>
                        <li>
                          • The selected design instructions guide image generation independently from reference templates.
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="text-center">
        <button
          type="button"
          onClick={() => onNavigate('/studio')}
          className="group inline-flex items-center gap-2.5 rounded-2xl bg-linear-to-r from-amber-500 via-orange-500 to-orange-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-orange-500/25 transition-all hover:brightness-110"
        >
          <span>Launch FlareAI Studio</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

export default WorkflowPage;