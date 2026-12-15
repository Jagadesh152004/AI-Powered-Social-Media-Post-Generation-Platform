
import { Sparkles, ArrowUpRight } from 'lucide-react';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="border-t border-white/[0.07] bg-[#040508]/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-amber-400 via-orange-500 to-orange-600 shadow-md shadow-orange-500/20">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-base font-bold text-white">FlareAI</p>
                <p className="text-xs text-orange-400/90">
                  AI Social Media Creative Studio
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-400">
              AI-Powered Social Media Post Generation Platform combining visual generation, reusable templates, and intelligent captions in one workspace.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-400">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="transition-colors hover:text-orange-300"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="transition-colors hover:text-orange-300"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/technologies')}
              className="transition-colors hover:text-orange-300"
            >
              Technologies
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/workflow')}
              className="transition-colors hover:text-orange-300"
            >
              Workflow
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="transition-colors hover:text-orange-300"
            >
              Contact
            </button>
          </div>

          {/* Launch CTA */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate('/studio')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-orange-500/40 bg-orange-500/10 px-4 py-2.5 text-xs font-semibold text-orange-300 transition-all hover:bg-orange-500 hover:text-white"
            >
              <span>Open FlareAI Studio</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/6 pt-6 text-center text-xs text-zinc-500 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} FlareAI — AI-Powered Social Media Post Generation Platform.</p>
          <p className="mt-1 sm:mt-0">Built with React, Spring Boot, PostgreSQL & Cloudflare Workers AI</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;