
import {
  Briefcase,
  Camera,
  Share2,
  PlaySquare,
  AtSign,
  CheckCircle2,
} from 'lucide-react';

const PLATFORMS = [
  {
    id: 'LinkedIn',
    label: 'LinkedIn',
    ratio: 'Professional • 1:1 / 4:5',
    icon: Briefcase,
  },
  {
    id: 'Instagram',
    label: 'Instagram',
    ratio: 'Visual Feed • 1:1 / 4:5',
    icon: Camera,
  },
  {
    id: 'Facebook',
    label: 'Facebook',
    ratio: 'Social Share • 16:9 / 1:1',
    icon: Share2,
  },
  {
    id: 'YouTube',
    label: 'YouTube',
    ratio: 'Thumbnail / Community • 16:9',
    icon: PlaySquare,
  },
  {
    id: 'X (Twitter)',
    label: 'X (Twitter)',
    ratio: 'Timeline Card • 16:9',
    icon: AtSign,
  },
];

const PlatformSelector = ({ selectedPlatform, onSelectPlatform }) => {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {PLATFORMS.map((platform) => {
        const Icon = platform.icon;
        const isSelected = selectedPlatform === platform.id;

        return (
          <button
            key={platform.id}
            type="button"
            onClick={() => onSelectPlatform(platform.id)}
            className={`group relative flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
              isSelected
                ? 'border-orange-500/60 bg-linear-to-br from-orange-500/20 to-amber-500/5 shadow-lg shadow-orange-500/10'
                : 'border-white/10 bg-white/2 hover:border-orange-500/35 hover:bg-white/4'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                  isSelected
                    ? 'border-orange-400/50 bg-orange-500/20 text-orange-300'
                    : 'border-white/10 bg-white/5 text-zinc-400 group-hover:text-orange-300'
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>

              {isSelected && (
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
              )}
            </div>

            <span
              className={`mt-3 text-sm font-semibold ${
                isSelected ? 'text-white' : 'text-zinc-200'
              }`}
            >
              {platform.label}
            </span>
            <span className="mt-0.5 text-[11px] text-zinc-500">
              {platform.ratio}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default PlatformSelector;