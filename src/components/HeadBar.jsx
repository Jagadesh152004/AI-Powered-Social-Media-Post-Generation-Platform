
import {
  Menu,
  Briefcase,
  Camera,
  Share2,
  PlaySquare,
  AtSign,
  User,
} from 'lucide-react';

const PLATFORM_ICONS = {
  LinkedIn: Briefcase,
  Instagram: Camera,
  Facebook: Share2,
  YouTube: PlaySquare,
  'X (Twitter)': AtSign,
};

const PAGE_TITLES = {
  chat: 'Chat Workspace',
  settings: 'Studio Settings',
  help: 'Help & Guide',
};

const TopBar = ({
  activePage,
  isBackendOnline,
  selectedPlatform,
  onOpenMobileSidebar,
  onQuickOpenSettings,
}) => {
  const PlatformIcon = PLATFORM_ICONS[selectedPlatform] || Briefcase;

  return (
    <header className="flex h-16 shrink-0 items-center justify-between px-4 sm:px-8">
      {/* Left: Mobile Menu Trigger + Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileSidebar}
          className="rounded-xl border border-white/10 bg-white/3 p-2 text-zinc-300 hover:border-orange-500/40 hover:text-white lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-sm sm:text-base">
          <span className="font-medium text-zinc-500">Studio</span>
          <span className="text-zinc-600">/</span>
          <h2 className="font-semibold text-white">
            {PAGE_TITLES[activePage] || 'Chat Workspace'}
          </h2>
        </div>
      </div>

      {/* Right: User-Friendly Connection Status, Active Platform & Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div
          className={`hidden items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium sm:flex ${
            isBackendOnline
              ? 'border-emerald-500/25 bg-emerald-950/30 text-emerald-300'
              : 'border-red-500/25 bg-red-950/30 text-red-300'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isBackendOnline
                ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                : 'bg-red-400'
            }`}
          />
          <span>
            {isBackendOnline ? 'Connected' : 'Connection unavailable'}
          </span>
        </div>

        {/* Active Platform Badge */}
        <button
          onClick={onQuickOpenSettings}
          title={`Default Platform: ${selectedPlatform} (Change in Settings)`}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400 transition-all hover:border-orange-400 hover:bg-orange-500/20"
        >
          <PlatformIcon className="h-4 w-4" />
        </button>

        {/* Studio User Pill */}
        <div className="flex items-center gap-2 rounded-full border border-orange-500/30 bg-linear-to-r from-orange-500/15 to-amber-500/10 py-1 pr-3 pl-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-linear-to-br from-orange-400 to-orange-600 text-white">
            <User className="h-4 w-4" />
          </div>
          <span className="hidden text-xs font-semibold text-orange-200 md:inline">
            SDE Studio
          </span>
        </div>
      </div>
    </header>
  );
};

export default TopBar;