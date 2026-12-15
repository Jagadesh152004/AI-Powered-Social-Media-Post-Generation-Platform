import { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  SlidersHorizontal,
  Briefcase,
  Camera,
  Share2,
  PlaySquare,
  AtSign,
  Palette,
  Image as ImageIcon,
  Loader2,
  AlertCircle,
  Download,
  Copy,
  Check,
  MessageSquare,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import GenerationLoader from './GenerationLoader';
import { formatPostDescriptionAndHashtags } from '../utils/postText';

const PLATFORM_ICONS = {
  LinkedIn: Briefcase,
  Instagram: Camera,
  Facebook: Share2,
  YouTube: PlaySquare,
  'X (Twitter)': AtSign,
};

const STARTER_PROMPTS = [
  'Explain the four types of inheritance in Java',
  '5 Spring Boot REST API best practices every backend dev should know',
  'How microservices communicate using Kafka vs REST',
  'Clean code principles: SOLID explained simply',
];

const ChatWorkspace = ({
  studioSettings,
  activeConversation,
  isLoadingConversation = false,
  messages,
  isGenerating,
  error,
  canRetry = false,
  onRetry,
  onRetryImage,
  onRequestDeleteImage,
  onSendPrompt,
  onOpenSettings,
}) => {
  const [promptInput, setPromptInput] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [decodeFailedIds, setDecodeFailedIds] = useState(() => new Set());
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const PlatformIcon = PLATFORM_ICONS[studioSettings.platform] || Briefcase;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating, error]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const trimmed = promptInput.trim();
    if (!trimmed || isGenerating) return;

    onSendPrompt(trimmed);
    setPromptInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleTextareaChange = (e) => {
    setPromptInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
  };

  const handleCopyText = async (text, key) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const handleDownloadImage = (imageUrl, id) => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    // eslint-disable-next-line react-hooks/purity
    link.download = `ai-studio-post-${id || Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const generatedCount = Array.isArray(activeConversation?.generatedImages)
    ? activeConversation.generatedImages.length
    : messages.filter((m) => m.role === 'assistant').length;

  return (
    <div className="mx-auto flex h-full w-full max-w-4xl flex-col">
      {/* Active Conversation Summary Bar */}
      {activeConversation && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/3 px-4 py-2.5 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            <MessageSquare className="h-3.5 w-3.5 shrink-0 text-orange-400" />
            <span className="truncate font-semibold text-white">
              {activeConversation.title || 'Untitled Conversation'}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-zinc-400">
            <span>
              {generatedCount} {generatedCount === 1 ? 'generated post' : 'generated posts'}
            </span>
            {(activeConversation.updatedAt || activeConversation.createdAt) && (
              <span className="hidden sm:inline text-zinc-500">
                Updated{' '}
                {new Date(
                  activeConversation.updatedAt || activeConversation.createdAt
                ).toLocaleString([], {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Scrollable Chat Feed */}
      <div className="flex-1 space-y-6 overflow-y-auto px-1 pt-2 pb-6">
        {isLoadingConversation ? (
          <div className="flex min-h-[55vh] flex-col items-center justify-center gap-3 text-center">
            <Loader2 className="h-7 w-7 animate-spin text-orange-400" />
            <p className="text-sm text-zinc-300">
              Loading conversation history...
            </p>
          </div>
        ) : messages.length === 0 && !isGenerating ? (
          <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400 via-orange-500 to-orange-600 shadow-xl shadow-orange-500/25">
              <Sparkles className="h-7 w-7 text-white" />
            </div>

            <h2 className="bg-linear-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
              {activeConversation
                ? activeConversation.title || 'Untitled Conversation'
                : 'What do you want to create today?'}
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-400">
              {activeConversation
                ? 'No generated posts in this conversation yet. Enter your post topic below for '
                : 'Enter your post topic below. FlareAI will generate a custom visual, platform-ready caption, and hashtags for '}
              <span className="font-medium text-orange-300">
                {studioSettings.platform}
              </span>
              .
            </p>

            {/* Quick Starter Chips */}
            <div className="mt-7 grid w-full max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-2">
              {STARTER_PROMPTS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setPromptInput(sample)}
                  className="glass-panel group rounded-xl p-3.5 text-left text-xs leading-relaxed text-zinc-300 transition-all hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-white"
                >
                  <span className="line-clamp-2">{sample}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) =>
            msg.role === 'user' ? (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[82%] rounded-2xl rounded-tr-sm border border-orange-500/30 bg-linear-to-br from-orange-500/20 to-amber-600/10 px-4 py-3 text-sm leading-relaxed text-zinc-100 shadow-md">
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  <div className="mt-1.5 flex items-center justify-end gap-2 text-[11px] text-orange-300/75">
                    <span>{msg.platform}</span>
                    <span>•</span>
                    <span>
                      {msg.designMode === 'reference'
                        ? msg.referenceImageName || 'Reference Template'
                        : 'Custom Design'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (() => {
              const { cleanCaption, hashtagsList, combinedCopyText } =
                formatPostDescriptionAndHashtags(
                  msg.postDescription,
                  msg.hashtags
                );

              return (
              <div key={msg.id} className="flex justify-start">
                <div className="glass-panel solar-fade-in w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 shadow-xl">
                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-orange-400" />
                      <span className="text-xs font-semibold text-white">
                        FlareAI
                      </span>
                      <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-[11px] font-medium text-orange-300">
                        {msg.platform}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {msg.createdAt && (
                        <span className="text-[11px] text-zinc-500">
                          {new Date(msg.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      )}

                      {onRequestDeleteImage &&
                        msg.generatedImageId !== null &&
                        msg.generatedImageId !== undefined && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onRequestDeleteImage(msg);
                            }}
                            title="Delete generated image"
                            aria-label="Delete generated image"
                            className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-red-500/20 hover:text-red-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                    </div>
                  </div>

                  {/* Generated Image Preview */}
                  <div className="relative bg-black/50 p-4">
                    {msg.isImageLoading ? (
                      <div className="flex h-56 flex-col items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-zinc-950/90 text-xs text-zinc-400">
                        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
                        <span>Retrieving generated image...</span>
                      </div>
                    ) : msg.imageError ||
                      !msg.imageUrl ||
                      decodeFailedIds.has(msg.id) ? (
                      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-red-500/25 bg-red-950/20 px-4 py-8 text-center text-xs text-red-200">
                        <AlertCircle className="h-6 w-6 text-red-400" />
                        <p className="max-w-sm leading-relaxed text-red-200/85">
                          {msg.imageError ||
                            'Unable to display this generated image.'}
                        </p>
                        {onRetryImage && (
                          <button
                            type="button"
                            onClick={() => {
                              setDecodeFailedIds((prev) => {
                                const next = new Set(prev);
                                next.delete(msg.id);
                                return next;
                              });
                              onRetryImage(msg.id);
                            }}
                            className="flex items-center gap-1.5 rounded-lg border border-orange-500/40 bg-orange-500/15 px-3 py-1.5 text-xs font-semibold text-orange-200 transition-colors hover:bg-orange-500/25 hover:text-white"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>Reload Image</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="group relative overflow-hidden rounded-xl border border-white/10">
                        <img
                          src={msg.imageUrl}
                          alt={msg.contentPrompt || 'Generated social media post'}
                          onError={() =>
                            setDecodeFailedIds((prev) => {
                              const next = new Set(prev);
                              next.add(msg.id);
                              return next;
                            })
                          }
                          className="max-h-110 w-full bg-zinc-950 object-contain"
                        />
                        <div className="absolute top-3 right-3 flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleDownloadImage(msg.imageUrl, msg.id)}
                            className="flex items-center gap-1.5 rounded-lg border border-orange-500/40 bg-black/80 px-3 py-1.5 text-xs font-medium text-orange-200 backdrop-blur-md transition-colors hover:bg-orange-500 hover:text-white"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download Image</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Unified Post Description (Caption + Hashtags) */}
                  {(cleanCaption || hashtagsList.length > 0) && (
                    <div className="p-4 pt-1">
                      <div className="rounded-xl border border-white/[0.07] bg-white/2 p-3.5">
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                            Post Description
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyText(combinedCopyText, `post-${msg.id}`)
                            }
                            className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-orange-500/40 hover:text-orange-300"
                          >
                            {copiedId === `post-${msg.id}` ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-400" />
                                <span className="text-emerald-300">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>

                        {cleanCaption && (
                          <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">
                            {cleanCaption}
                          </p>
                        )}

                        {hashtagsList.length > 0 && (
                          <div
                            className={`flex flex-wrap gap-1.5 ${
                              cleanCaption ? 'mt-3' : ''
                            }`}
                          >
                            {hashtagsList.map((tag, idx) => (
                              <span
                                key={`${msg.id}-tag-${idx}`}
                                className="rounded-md bg-orange-500/10 px-2 py-0.5 text-xs font-medium text-orange-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              );
            })()
          )
        )}

        {/* Error Alert with Retry Generation */}
        {error && (
          <div className="solar-fade-in flex flex-col gap-3 rounded-xl border border-red-500/30 bg-red-950/30 px-4 py-3.5 text-xs text-red-200 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <div>
                <p className="font-semibold text-red-300">
                  Unable to Generate Post
                </p>
                <p className="mt-0.5 leading-relaxed text-red-200/85">
                  {error}
                </p>
              </div>
            </div>

            {canRetry && onRetry && (
              <button
                type="button"
                onClick={onRetry}
                disabled={isGenerating}
                className="flex shrink-0 items-center justify-center gap-1.5 self-end rounded-lg border border-orange-500/45 bg-orange-500/20 px-3.5 py-2 text-xs font-semibold text-orange-100 transition-colors hover:bg-orange-500/35 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:self-center"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Retrying...</span>
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Retry Generation</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}

        {/* Animated AI Generation Stage Card */}
        {isGenerating && (
          <GenerationLoader
            platform={studioSettings.platform}
            designMode={studioSettings.designMode}
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Gemini-Style Floating Prompt Dock */}
      <form
        onSubmit={handleSubmit}
        className="glass-panel solar-border-glow shrink-0 rounded-2xl p-3 transition-all"
      >
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-white/6 pb-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* Active Platform Pill */}
            <button
              type="button"
              onClick={onOpenSettings}
              title="Change platform in Settings"
              className="flex items-center gap-1.5 rounded-lg border border-orange-500/30 bg-orange-500/10 px-2.5 py-1 text-xs font-medium text-orange-300 transition-colors hover:border-orange-400"
            >
              <PlatformIcon className="h-3.5 w-3.5 text-orange-400" />
              <span>{studioSettings.platform}</span>
            </button>

            {/* Active Design Mode Pill (shows Template Name, never raw ID) */}
            <button
              type="button"
              onClick={onOpenSettings}
              title="Change design style or reference template in Settings"
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/4 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-orange-500/40 hover:text-white"
            >
              {studioSettings.designMode === 'reference' ? (
                <>
                  <ImageIcon className="h-3.5 w-3.5 text-amber-400" />
                  <span className="max-w-50 truncate">
                    {studioSettings.referenceImageName
                      ? `Template: ${studioSettings.referenceImageName}`
                      : 'No Template Selected'}
                  </span>
                </>
              ) : (
                <>
                  <Palette className="h-3.5 w-3.5 text-orange-400" />
                  <span className="max-w-50 truncate">
                    Custom: {studioSettings.defaultDesignPrompt || 'Default Style'}
                  </span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-orange-300"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Studio Settings</span>
          </button>
        </div>

        {/* Prompt Input Row */}
        <div className="flex items-end gap-2.5">
          <textarea
            ref={textareaRef}
            rows={1}
            value={promptInput}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            disabled={isGenerating}
            placeholder="Describe your post content... e.g., 'Explain the four types of inheritance in Java'"
            className="max-h-36 min-h-10.5 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={!promptInput.trim() || isGenerating}
            className="flex h-10 shrink-0 items-center gap-2 rounded-xl bg-linear-to-r from-amber-500 via-orange-500 to-orange-600 px-4 text-xs font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Generate AI Post</span>
                <Send className="h-3.5 w-3.5 opacity-80" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatWorkspace;