import { useState } from 'react';
import {
  Sparkles,
  Plus,
  MessageSquare,
  Settings,
  HelpCircle,
  X,
  RefreshCw,
  Pencil,
  Trash2,
  Check,
  Loader2,
  AlertCircle,
  Image as ImageIcon,
  ArrowLeft,
} from 'lucide-react';

const formatShortDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
};

const Sidebar = ({
  activePage,
  onSelectPage,
  conversations = [],
  activeConversationId,
  isLoadingConversations = false,
  isCreatingConversation = false,
  conversationError = '',
  onCreateConversation,
  onSelectConversation,
  onRenameConversation,
  onRequestDeleteConversation,
  onRefreshConversations,
  onBackToWebsite,
  isMobileOpen,
  onCloseMobile,
}) => {
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [savingId, setSavingId] = useState(null);

  const navItems = [
    { id: 'chat', label: 'Chat Studio', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help & Guide', icon: HelpCircle },
  ];

  const handleNavClick = (pageId) => {
    onSelectPage(pageId);
    if (onCloseMobile) onCloseMobile();
  };

  const handleNewConversationClick = async () => {
    await onCreateConversation();
    if (onCloseMobile) onCloseMobile();
  };

  const startEditing = (e, conv) => {
    e.stopPropagation();
    setEditingId(conv.id);
    setEditingTitle(conv.title || '');
  };

  const cancelEditing = (e) => {
    if (e) e.stopPropagation();
    setEditingId(null);
    setEditingTitle('');
  };

  const saveEditing = async (e, id) => {
    if (e) e.stopPropagation();
    const trimmed = editingTitle.trim();
    if (!trimmed || savingId) return;

    setSavingId(id);
    try {
      await onRenameConversation(id, trimmed);
      setEditingId(null);
      setEditingTitle('');
    } catch {
      // Error surfaced via conversationError in App
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteClick = (e, conv) => {
    e.stopPropagation();
    onRequestDeleteConversation(conv);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-black/75 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Floating Glass Pill Sidebar */}
      <aside
        className={`fixed inset-y-3 left-3 z-40 flex w-68 flex-col rounded-2xl glass-panel transition-transform duration-300 lg:static lg:my-3 lg:ml-3 lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : 'translate-x-[-115%]'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <div
            onClick={() => handleNavClick('chat')}
            className="flex cursor-pointer items-center gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-amber-400 via-orange-500 to-orange-600 shadow-lg shadow-orange-500/25">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white">
                FlareAI
              </h1>
              <p className="text-[11px] font-medium leading-tight text-orange-400/80">
                AI Social Media Creative Studio
              </p>
            </div>
          </div>

          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* New Conversation Action Button */}
        <div className="px-4 pb-3">
          <button
            type="button"
            onClick={handleNewConversationClick}
            disabled={isCreatingConversation}
            className="group flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/3 px-3.5 py-2.5 text-sm font-medium text-zinc-200 transition-all hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isCreatingConversation ? (
              <Loader2 className="h-4 w-4 animate-spin text-orange-400" />
            ) : (
              <Plus className="h-4 w-4 text-orange-400 transition-transform duration-200 group-hover:rotate-90" />
            )}
            <span>
              {isCreatingConversation ? 'Creating...' : 'New Conversation'}
            </span>
          </button>
        </div>

        {/* Primary Navigation */}
        <nav className="space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'border border-orange-500/40 bg-linear-to-r from-orange-500/20 to-amber-500/5 text-orange-300 shadow-sm shadow-orange-500/10'
                    : 'border border-transparent text-zinc-400 hover:bg-white/4 hover:text-zinc-100'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? 'text-orange-400' : 'text-zinc-500'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="my-4 border-t border-white/[0.07]" />

        {/* Conversation History */}
        <div className="flex flex-1 flex-col overflow-hidden px-3 pb-3">
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
              Conversations ({conversations.length})
            </span>
            <button
              type="button"
              onClick={onRefreshConversations}
              disabled={isLoadingConversations}
              title="Refresh conversations"
              aria-label="Refresh conversations"
              className="rounded-md p-1 text-zinc-500 transition-colors hover:bg-white/5 hover:text-orange-300 disabled:opacity-40"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${
                  isLoadingConversations ? 'animate-spin text-orange-400' : ''
                }`}
              />
            </button>
          </div>

          {conversationError && (
            <div className="mb-2 flex items-start gap-1.5 rounded-lg border border-red-500/25 bg-red-950/30 px-2.5 py-2 text-[11px] text-red-300">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400" />
              <span className="line-clamp-2">{conversationError}</span>
            </div>
          )}

          <div className="flex-1 space-y-1 overflow-y-auto pr-1">
            {isLoadingConversations && conversations.length === 0 ? (
              <div className="flex items-center gap-2 px-2 py-3 text-xs text-zinc-400">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-orange-400" />
                <span>Loading conversations...</span>
              </div>
            ) : conversations.length === 0 ? (
              <p className="px-2 py-3 text-xs leading-relaxed text-zinc-500">
                No conversations yet. Click &ldquo;New Conversation&rdquo; to start.
              </p>
            ) : (
              conversations.map((conv) => {
                const isSelected =
                  activePage === 'chat' &&
                  String(activeConversationId) === String(conv.id);
                const isEditing = editingId === conv.id;
                const isSaving = savingId === conv.id;
                const imageCount = Array.isArray(conv.generatedImages)
                  ? conv.generatedImages.length
                  : null;
                const dateLabel = formatShortDate(
                  conv.updatedAt || conv.createdAt
                );

                return (
                  <div
                    key={conv.id}
                    onClick={() => {
                      if (isEditing) return;
                      onSelectConversation(conv);
                      if (onCloseMobile) onCloseMobile();
                    }}
                    className={`group flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                      isSelected
                        ? 'border border-orange-500/30 bg-orange-500/15 text-orange-200'
                        : 'border border-transparent text-zinc-400 hover:bg-white/4 hover:text-zinc-200'
                    }`}
                  >
                    {isEditing ? (
                      <div
                        className="flex flex-1 items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="text"
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') saveEditing(e, conv.id);
                            if (e.key === 'Escape') cancelEditing(e);
                          }}
                          autoFocus
                          disabled={isSaving}
                          className="min-w-0 flex-1 rounded-md border border-orange-500/50 bg-black/60 px-2 py-1 text-xs text-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={(e) => saveEditing(e, conv.id)}
                          disabled={isSaving || !editingTitle.trim()}
                          title="Save title"
                          className="rounded p-1 text-emerald-400 hover:bg-emerald-500/20 disabled:opacity-40"
                        >
                          {isSaving ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Check className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={cancelEditing}
                          disabled={isSaving}
                          title="Cancel"
                          className="rounded p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="min-w-0 flex-1">
                          <p
                            className={`truncate font-medium ${
                              isSelected ? 'text-orange-200' : 'text-zinc-300'
                            }`}
                            title={conv.title}
                          >
                            {conv.title || 'Untitled Conversation'}
                          </p>
                          {(dateLabel || imageCount !== null) && (
                            <div className="mt-0.5 flex items-center gap-2 text-[10px] text-zinc-500">
                              {dateLabel && <span>{dateLabel}</span>}
                              {imageCount !== null && (
                                <span className="flex items-center gap-0.5">
                                  <ImageIcon className="h-2.5 w-2.5" />
                                  {imageCount}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        <div
                          className={`flex shrink-0 items-center gap-0.5 transition-opacity ${
                            isSelected
                              ? 'opacity-100'
                              : 'opacity-100 sm:opacity-0 sm:group-hover:opacity-100'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={(e) => startEditing(e, conv)}
                            title="Rename conversation"
                            aria-label={`Rename ${conv.title}`}
                            className="rounded p-1 text-zinc-400 transition-colors hover:bg-white/10 hover:text-orange-300"
                          >
                            <Pencil className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleDeleteClick(e, conv)}
                            title="Delete conversation"
                            aria-label={`Delete ${conv.title}`}
                            className="rounded p-1 text-zinc-400 transition-colors hover:bg-red-500/20 hover:text-red-300"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Return to Landing Website */}
        {onBackToWebsite && (
          <div className="border-t border-white/[0.07] p-3">
            <button
              type="button"
              onClick={() => {
                onBackToWebsite();
                if (onCloseMobile) onCloseMobile();
              }}
              className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/2 px-3.5 py-2 text-xs font-medium text-zinc-400 transition-colors hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-200"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-orange-400" />
              <span>Back to FlareAI Home</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
