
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
    title: 'Step 1 – Start or Open a Conversation',
    description:
      'Users start a new conversation or open an existing conversation from the FlareAI Studio sidebar to maintain conversation-based image history.',
    icon: MessagesSquare,
    accent: 'border-orange-500/40 bg-orange-500/15 text-orange-300',
  },
  {
    number: '02',
    title: 'Step 2 – Enter Topic Content',
    description:
      'Users enter a topic or detailed explanation in the chat input to specify the subject of the social media post.',
    icon: FileText,
    accent: 'border-blue-500/40 bg-blue-500/15 text-blue-300',
  },
  {
    number: '03',
    title: 'Step 3 – Select Social Media Platform',
    description:
      'Users select a social media platform so the generated visual and supporting copy match the target audience.',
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
    title: 'Step 4 – Choose Reference Image & Custom Design Prompt',
    description:
      'Before the Spring Boot backend processes the image-generation request, users optionally select or upload a reference image and select a custom design prompt:',
    isDesignSplit: true,
    icon: Palette,
    accent: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
  },
  {
    number: '05',
    title: 'Step 5 – Spring Boot & FLUX.2 Klein 4B Image Generation',
    description:
      'The Spring Boot backend processes the image-generation request and calls Cloudflare Workers AI via WebClient, generating the image using FLUX.2 Klein 4B.',
    icon: Cpu,
    accent: 'border-orange-500/40 bg-orange-500/15 text-orange-300',
  },
  {
    number: '06',
    title: 'Step 6 – Llama 3.2 11B Vision Content Generation',
    description:
      'Llama 3.2 11B Vision Instruct generates supporting social media descriptions, captions, and relevant hashtags based on the topic, visual, and platform.',
    icon: MessageSquareText,
    accent: 'border-blue-500/40 bg-blue-500/15 text-blue-300',
  },
  {
    number: '07',
    title: 'Step 7 – Cloudinary Upload & Supabase PostgreSQL Persistence',
    description:
      'Generated images are uploaded to Cloudinary for cloud storage, while Supabase PostgreSQL stores image metadata, Cloudinary URLs, public IDs, prompts, and conversation records.',
    icon: Database,
    accent: 'border-violet-500/40 bg-violet-500/15 text-violet-300',
  },
  {
    number: '08',
    title: 'Step 8 – Retrieve, Download & Manage Deletions',
    description:
      'React retrieves generated image information through Spring Boot REST APIs so users can view, download PNGs, delete individual generated images (removing the image from Cloudinary and its Supabase record), or delete complete conversations (removing all associated generated images from Cloudinary and Supabase followed by the conversation record, while preserving reusable reference images).',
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
          Follow the end-to-end pipeline from entering your topic, reference image, and custom design prompt to FLUX.2 Klein 4B image synthesis, Llama 3.2 11B Vision content generation, Cloudinary storage, and Supabase PostgreSQL persistence.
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
                        <li>• Optionally select or upload a reusable reference image.</li>
                        <li>• Guides visual layout, colors, typography style, and composition.</li>
                        <li>• Applies your new topic content without overwriting the template.</li>
                        <li>• Reusable reference images are not automatically deleted when a conversation is deleted.</li>
                      </ul>
                    </div>

                    <div className="rounded-xl border border-blue-500/30 bg-blue-500/6 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-blue-300 uppercase">
                        <Palette className="h-4 w-4" />
                        <span>Option B – Custom Design Prompt</span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-zinc-300">
                        <li>
                          • Select a saved custom design prompt or create, edit, and delete prompts in Studio Settings.
                        </li>
                        <li>
                          • Spring Boot processes the custom design prompt and topic independently from reference templates.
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