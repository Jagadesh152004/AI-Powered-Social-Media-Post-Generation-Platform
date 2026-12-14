
import { useState } from 'react';
import {
  Palette,
  Image as ImageIcon,
  Sparkles,
  Loader2,
  AlertCircle,
  RefreshCw,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import ReferenceImagePicker from './ReferenceImagePicker';

const getPresetName = (preset) =>
  preset?.name || preset?.label || preset?.title || 'Preset';

const getPresetPrompt = (preset) =>
  preset?.designPrompt ?? preset?.prompt ?? '';

const getPresetKey = (preset) => preset?.id ?? getPresetName(preset);

const DesignModeSelector = ({
  designMode,
  onChangeDesignMode,
  defaultDesignPrompt,
  onChangeDesignPrompt,
  customDesignPresets = [],
  isLoadingPresets = false,
  presetsError = '',
  presetSuccessMessage = '',
  onRefreshPresets,
  onAddPreset,
  onEditPreset,
  onDeletePreset,
  referenceImageId,
  onSelectReferenceTemplate,
  savedTemplates,
  isLoadingTemplates,
  onUploadTemplate,
  onDeleteTemplate,
}) => {
  const [selectedPresetKey, setSelectedPresetKey] = useState(null);

  const selectedPreset =
    customDesignPresets.find(
      (preset) =>
        selectedPresetKey !== null &&
        String(getPresetKey(preset)) === String(selectedPresetKey)
    ) ||
    customDesignPresets.find((preset) => {
      const prompt = getPresetPrompt(preset);
      return (
        Boolean(prompt) &&
        defaultDesignPrompt.trim() === String(prompt).trim()
      );
    }) ||
    null;

  const handleSelectPreset = (preset) => {
    setSelectedPresetKey(getPresetKey(preset));
    onChangeDesignPrompt(getPresetPrompt(preset));
  };
  return (
    <div className="space-y-5">
      {/* Mode Switcher Tabs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onChangeDesignMode('custom')}
          className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
            designMode === 'custom'
              ? 'border-orange-500/60 bg-linear-to-br from-orange-500/20 to-amber-500/5 shadow-lg shadow-orange-500/10'
              : 'border-white/10 bg-white/2 hover:border-orange-500/35'
          }`}
        >
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
              designMode === 'custom'
                ? 'border-orange-400/50 bg-orange-500/20 text-orange-300'
                : 'border-white/10 bg-white/5 text-zinc-400'
            }`}
          >
            <Palette className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Custom Design</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              Describe the visual theme, colors, and style. Your chat prompt supplies the post content.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onChangeDesignMode('reference')}
          className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
            designMode === 'reference'
              ? 'border-orange-500/60 bg-linear-to-br from-orange-500/20 to-amber-500/5 shadow-lg shadow-orange-500/10'
              : 'border-white/10 bg-white/2 hover:border-orange-500/35'
          }`}
        >
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
              designMode === 'reference'
                ? 'border-orange-400/50 bg-orange-500/20 text-orange-300'
                : 'border-white/10 bg-white/5 text-zinc-400'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              Reference Image Template
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              Select a saved template image to guide visual style and layout for your new post content.
            </p>
          </div>
        </button>
      </div>

      {/* Conditional Mode Panel */}
      {designMode === 'custom' ? (
        <div className="space-y-3 rounded-xl border border-white/8 bg-black/30 p-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-zinc-200">
              Visual Design Style
            </label>
            <span className="text-[11px] text-zinc-500">
              Appearance & colors • Not post text
            </span>
          </div>

          {/* 1. Selected Preset Action Row ABOVE the textarea */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-white/2 px-3 py-2">
            <div className="flex min-w-0 items-center gap-2 text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-orange-400" />
              <span className="text-zinc-400">Selected Preset:</span>
              <span
                className={`truncate font-medium ${
                  selectedPreset ? 'text-orange-200' : 'text-zinc-500'
                }`}
              >
                {selectedPreset ? getPresetName(selectedPreset) : 'None'}
              </span>
            </div>

            {(onEditPreset || onDeletePreset) && (
              <div className="flex shrink-0 items-center gap-1.5">
                {onEditPreset && (
                  <button
                    type="button"
                    disabled={!selectedPreset}
                    onClick={() => selectedPreset && onEditPreset(selectedPreset)}
                    className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition-colors hover:border-orange-500/40 hover:bg-orange-500/15 hover:text-orange-200 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                )}

                {onDeletePreset && (
                  <button
                    type="button"
                    disabled={!selectedPreset}
                    onClick={() =>
                      selectedPreset && onDeletePreset(selectedPreset)
                    }
                    className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition-colors hover:border-red-500/40 hover:bg-red-500/15 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Delete</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 2. Visual Design Style Textarea */}
          <textarea
            rows={3}
            value={defaultDesignPrompt}
            onChange={(e) => onChangeDesignPrompt(e.target.value)}
            placeholder="e.g., Dark cyberpunk background, neon blue and purple colors, modern technology style."
            className="w-full resize-none rounded-xl border border-white/10 bg-black/50 p-3 text-sm leading-relaxed text-white placeholder-zinc-500 focus:border-orange-500/60 focus:outline-none"
          />

          {/* 3-5. Quick Visual Presets Heading + Chips + Add New Prompt BELOW the textarea */}
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
                <Sparkles className="h-3 w-3 text-orange-400" />
                <span>Quick Visual Presets:</span>
              </span>

              <div className="flex items-center gap-1.5">
                {onAddPreset && (
                  <button
                    type="button"
                    onClick={onAddPreset}
                    className="flex items-center gap-1 rounded-lg border border-orange-500/35 bg-orange-500/10 px-2.5 py-1 text-[11px] font-medium text-orange-300 transition-colors hover:border-orange-400 hover:bg-orange-500/20 hover:text-orange-200"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add New Prompt</span>
                  </button>
                )}

                {onRefreshPresets && (
                  <button
                    type="button"
                    onClick={onRefreshPresets}
                    disabled={isLoadingPresets}
                    title="Reload presets"
                    aria-label="Reload presets"
                    className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-white/5 hover:text-orange-300 disabled:opacity-40"
                  >
                    <RefreshCw
                      className={`h-3 w-3 ${
                        isLoadingPresets ? 'animate-spin text-orange-400' : ''
                      }`}
                    />
                  </button>
                )}
              </div>
            </div>

            {presetSuccessMessage && (
              <div className="mb-2.5 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-950/35 px-3 py-1.5 text-xs text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>{presetSuccessMessage}</span>
              </div>
            )}

            {isLoadingPresets && customDesignPresets.length === 0 ? (
              <div className="flex items-center gap-2 py-1.5 text-xs text-zinc-400">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-orange-400" />
                <span>Loading presets...</span>
              </div>
            ) : presetsError ? (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-500/30 bg-red-950/30 px-3 py-2 text-xs text-red-300">
                <span className="flex items-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0 text-red-400" />
                  <span>{presetsError}</span>
                </span>
                {onRefreshPresets && (
                  <button
                    type="button"
                    onClick={onRefreshPresets}
                    className="rounded-md border border-orange-500/40 bg-orange-500/15 px-2.5 py-1 text-[11px] font-medium text-orange-200 hover:bg-orange-500/25"
                  >
                    Retry
                  </button>
                )}
              </div>
            ) : customDesignPresets.length === 0 ? (
              <p className="py-1 text-xs text-zinc-500">
                No visual presets available yet. Click &ldquo;Add New Prompt&rdquo; to create one.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {customDesignPresets.map((preset) => {
                  const presetKey = getPresetKey(preset);
                  const presetName = getPresetName(preset);
                  const presetPrompt = getPresetPrompt(preset);
                  const isSelected =
                    selectedPreset !== null &&
                    String(getPresetKey(selectedPreset)) === String(presetKey);

                  return (
                    <button
                      key={presetKey}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      title={presetPrompt}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
                        isSelected
                          ? 'border-orange-500/50 bg-orange-500/15 text-orange-200'
                          : 'border-white/10 bg-white/3 text-zinc-300 hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-200'
                      }`}
                    >
                      {presetName}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-white/8 bg-black/30 p-4">
          <ReferenceImagePicker
            referenceImageId={referenceImageId}
            onSelectReferenceTemplate={onSelectReferenceTemplate}
            savedTemplates={savedTemplates}
            isLoadingTemplates={isLoadingTemplates}
            onUploadTemplate={onUploadTemplate}
            onDeleteTemplate={onDeleteTemplate}
          />
        </div>
      )}
    </div>
  );
};

export default DesignModeSelector;