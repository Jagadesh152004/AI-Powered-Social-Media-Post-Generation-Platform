
import { Monitor, Server, Database, Cpu } from 'lucide-react';

const TECH_CATEGORIES = [
  {
    category: 'Frontend',
    subtitle: 'Interactive single-page client interface and responsive Solar Flare styling',
    icon: Monitor,
    badgeColor: 'border-blue-500/35 bg-blue-500/10 text-blue-300',
    items: [
      {
        name: 'React.js',
        description: 'Building the interactive user interface.',
        mark: '⚛',
        accent: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
      },
      {
        name: 'JavaScript',
        description: 'Application functionality and interactions.',
        mark: 'JS',
        accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
      },
      {
        name: 'Vite',
        description: 'Frontend development and build tooling.',
        mark: '⚡',
        accent: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
      },
      {
        name: 'Tailwind CSS',
        description: 'Styling and responsive layouts.',
        mark: 'TW',
        accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
      },
    ],
  },
  {
    category: 'Backend',
    subtitle: 'Enterprise REST API orchestration, reactive HTTP client, and persistence layer',
    icon: Server,
    badgeColor: 'border-orange-500/35 bg-orange-500/10 text-orange-300',
    items: [
      {
        name: 'Java 21',
        description: 'Backend programming language.',
        mark: 'J21',
        accent: 'text-orange-400 border-orange-500/30 bg-orange-500/10',
      },
      {
        name: 'Spring Boot',
        description: 'REST API development.',
        mark: 'SB',
        accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
      },
      {
        name: 'Spring Data JPA',
        description: 'Database persistence.',
        mark: 'JPA',
        accent: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
      },
      {
        name: 'Hibernate',
        description: 'ORM implementation.',
        mark: 'ORM',
        accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
      },
      {
        name: 'Lombok',
        description: 'Reducing Java boilerplate.',
        mark: 'LB',
        accent: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
      },
      {
        name: 'WebClient',
        description: 'External API communication.',
        mark: 'WC',
        accent: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
      },
    ],
  },
  {
    category: 'Database',
    subtitle: 'Relational storage for binary image assets, templates, and post metadata',
    icon: Database,
    badgeColor: 'border-violet-500/35 bg-violet-500/10 text-violet-300',
    items: [
      {
        name: 'PostgreSQL',
        description:
          'Storing reference images, generated images and application data.',
        mark: 'PG',
        accent: 'text-indigo-300 border-indigo-500/30 bg-indigo-500/10',
      },
    ],
  },
  {
    category: 'AI Services',
    subtitle: 'Cloudflare serverless GPU inference for image generation and multimodal vision',
    icon: Cpu,
    badgeColor: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
    items: [
      {
        name: 'Cloudflare Workers AI',
        description: 'AI model integration.',
        mark: 'CF',
        accent: 'text-orange-400 border-orange-500/30 bg-orange-500/10',
      },
      {
        name: 'FLUX.2 Klein 4B',
        modelId: '@cf/black-forest-labs/flux-2-klein-4b',
        description: 'AI image generation.',
        mark: 'FX',
        accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
      },
      {
        name: 'Llama 3.2 11B Vision Instruct',
        modelId: '@cf/meta/llama-3.2-11b-vision-instruct',
        description: 'Caption and hashtag generation.',
        mark: 'LM',
        accent: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
      },
    ],
  },
];

const TechnologiesPage = () => {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 pt-12 pb-20 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold text-violet-300">
          Architecture & Stack
        </span>
        <h1 className="mt-4 bg-linear-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          Technologies Behind FlareAI
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Every layer of FlareAI is engineered with modern full-stack technologies—from the React user interface and Java 21 Spring Boot API to PostgreSQL persistence and Cloudflare Workers AI models.
        </p>
      </div>

      {/* Distinct Technology Category Sections */}
      <div className="space-y-10">
        {TECH_CATEGORIES.map((group) => {
          const GroupIcon = group.icon;
          return (
            <section
              key={group.category}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-5">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${group.badgeColor}`}
                  >
                    <GroupIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      {group.category}
                    </h2>
                    <p className="text-xs text-zinc-400 sm:text-sm">
                      {group.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-2xl border border-white/[0.07] bg-black/40 p-5 transition-all hover:border-orange-500/35 hover:bg-white/2"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold ${tech.accent}`}
                      >
                        {tech.mark}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-semibold text-white">
                          {tech.name}
                        </h3>
                        {tech.modelId && (
                          <p className="truncate font-mono text-[11px] text-orange-300/80">
                            {tech.modelId}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {tech.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default TechnologiesPage;