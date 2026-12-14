import { useState, useEffect } from 'react';
import { Palette, X, Loader2, AlertCircle, Check } from 'lucide-react';

const CustomDesignPromptModal = ({
  mode = 'create', // 'create' | 'edit'
  initialPreset = null,
  onLoadPresetDetail,
  isSaving = false,
  apiError = '',
  onClose,
  onSubmit,
}) => {
  const isEdit = mode === 'edit';

  const [name, setName] = useState(() =>
    isEdit && initialPreset
      ? initialPreset.name || initialPreset.label || initialPreset.title || ''
      : ''
  );
  const [designPrompt, setDesignPrompt] = useState(() =>
    isEdit && initialPreset
      ? initialPreset.designPrompt ?? initialPreset.prompt ?? ''
      : ''
  );
  const [validationError, setValidationError] = useState('');
  const [isLoadingDetail, setIsLoadingDetail] = useState(() =>
    Boolean(isEdit && initialPreset?.id && onLoadPresetDetail)
  );

  useEffect(() => {
    if (!isEdit || !initialPreset?.id || !onLoadPresetDetail) {
      return undefined;
    }

    let isCancelled = false;

    onLoadPresetDetail(initialPreset.id)
      .then((detail) => {
        if (isCancelled || !detail) return;
        setName(detail.name || detail.label || detail.title || '');
        setDesignPrompt(detail.designPrompt ?? detail.prompt ?? '');
      })
      .catch(() => {
        // Fall back to already loaded preset fields
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoadingDetail(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [isEdit, initialPreset?.id, onLoadPresetDetail]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isSaving) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSaving, onClose]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isSaving || isLoadingDetail) return;

    const trimmedName = name.trim();
    const trimmedPrompt = designPrompt.trim();

    if (!trimmedName) {
      setValidationError('Please enter a Prompt Name.');
      return;
    }

    if (!trimmedPrompt) {
      setValidationError('Please enter a Design Prompt.');
      return;
    }

    setValidationError('');
    await onSubmit({
      name: trimmedName,
      designPrompt: trimmedPrompt,
    });
  };

  const displayError = validationError || apiError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-design-prompt-modal-title"
      onClick={() => {
        if (!isSaving) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel solar-border-glow w-full max-w-lg rounded-2xl p-5 shadow-2xl sm:p-6"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
              <Palette className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="custom-design-prompt-modal-title"
                className="text-base font-semibold text-white"
              >
                {isEdit ? 'Edit Custom Design Prompt' : 'Add New Custom Design Prompt'}
              </h3>
              <p className="text-xs text-zinc-400">
                {isEdit
                  ? 'Update the saved preset name or visual style instructions.'
                  : 'Save a reusable visual style preset to Quick Visual Presets.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
          {isLoadingDetail && (
            <div className="flex items-center gap-2 text-xs text-orange-300">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Loading latest prompt details...</span>
            </div>
          )}

          <div>
            <label
              htmlFor="preset-name-input"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Prompt Name <span className="text-orange-400">*</span>
            </label>
            <input
              id="preset-name-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (validationError) setValidationError('');
              }}
              disabled={isSaving || isLoadingDetail}
              placeholder="e.g., Solar Flare Gradient"
              autoFocus
              className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-orange-500/60 focus:outline-none disabled:opacity-50"
            />
          </div>

          <div>
            <label
              htmlFor="preset-design-prompt-input"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Design Prompt <span className="text-orange-400">*</span>
            </label>
            <textarea
              id="preset-design-prompt-input"
              rows={4}
              value={designPrompt}
              onChange={(e) => {
                setDesignPrompt(e.target.value);
                if (validationError) setValidationError('');
              }}
              disabled={isSaving || isLoadingDetail}
              placeholder="Describe the visual design, colors, lighting, layout, and typography..."
              className="w-full resize-none rounded-xl border border-white/10 bg-black/50 p-3 text-sm leading-relaxed text-white placeholder-zinc-500 focus:border-orange-500/60 focus:outline-none disabled:opacity-50"
            />
          </div>

          {displayError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-950/40 px-3.5 py-2.5 text-xs text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <span>{displayError}</span>
            </div>
          )}

          <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSaving || isLoadingDetail}
              className="flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-amber-500 to-orange-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-orange-500/20 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Check className="h-4 w-4" />
                  <span>Save</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomDesignPromptModal;
