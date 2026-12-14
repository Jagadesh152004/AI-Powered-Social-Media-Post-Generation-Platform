import { useState } from 'react';
import {
  Share2,
  Palette,
  Check,
  RotateCcw,
  ArrowLeft,
} from 'lucide-react';
import PlatformSelector from '../components/PlatformSelector';
import DesignModeSelector from '../components/DesignModeSelector';

const Settings = ({
  studioSettings,
  onUpdateSettings,
  onResetSettings,
  customDesignPresets,
  isLoadingPresets,
  presetsError,
  presetSuccessMessage,
  onRefreshPresets,
  onAddPreset,
  onEditPreset,
  onDeletePreset,
  savedTemplates,
  isLoadingTemplates,
  onUploadTemplate,
  onDeleteTemplate,
  onBackToChat,
}) => {
  const [savedNotice, setSavedNotice] = useState(false);

  const handleFieldChange = (field, value) => {
    onUpdateSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleSelectReferenceTemplate = (template) => {
    onUpdateSettings((prev) => ({
      ...prev,
      referenceImageId: template.id,
      referenceImageName: template.name,
    }));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-2 pb-10">
      {/* Top Action Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Studio Settings
          </h2>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Choose your target social platform, visual design style, and reusable reference templates.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {savedNotice && (
            <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <Check className="h-3.5 w-3.5" />
              <span>Saved</span>
            </span>
          )}

          <button
            type="button"
            onClick={onResetSettings}
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onBackToChat}
            className="flex items-center gap-1.5 rounded-xl bg-linear-to-r from-amber-500 to-orange-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-orange-500/20 hover:brightness-110"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Chat</span>
          </button>
        </div>
      </div>

      {/* Section 1: Target Social Media Platform */}
      <section className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/10 text-orange-400">
            <Share2 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              Target Social Media Platform
            </h3>
            <p className="text-xs text-zinc-400">
              Tailors visual layout, caption tone, and hashtags for your chosen network
            </p>
          </div>
        </div>

        <PlatformSelector
          selectedPlatform={studioSettings.platform}
          onSelectPlatform={(platform) => handleFieldChange('platform', platform)}
        />
      </section>

      {/* Section 2: Visual Design Mode & Reference Templates */}
      <section className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/10 text-orange-400">
            <Palette className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              Visual Design & Reference Templates
            </h3>
            <p className="text-xs text-zinc-400">
              Switch between custom style instructions or a saved reference template
            </p>
          </div>
        </div>

        <DesignModeSelector
          designMode={studioSettings.designMode}
          onChangeDesignMode={(mode) => handleFieldChange('designMode', mode)}
          defaultDesignPrompt={studioSettings.defaultDesignPrompt}
          onChangeDesignPrompt={(prompt) =>
            handleFieldChange('defaultDesignPrompt', prompt)
          }
          customDesignPresets={customDesignPresets}
          isLoadingPresets={isLoadingPresets}
          presetsError={presetsError}
          presetSuccessMessage={presetSuccessMessage}
          onRefreshPresets={onRefreshPresets}
          onAddPreset={onAddPreset}
          onEditPreset={onEditPreset}
          onDeletePreset={onDeletePreset}
          referenceImageId={studioSettings.referenceImageId}
          onSelectReferenceTemplate={handleSelectReferenceTemplate}
          savedTemplates={savedTemplates}
          isLoadingTemplates={isLoadingTemplates}
          onUploadTemplate={onUploadTemplate}
          onDeleteTemplate={onDeleteTemplate}
        />
      </section>
    </div>
  );
};

export default Settings;