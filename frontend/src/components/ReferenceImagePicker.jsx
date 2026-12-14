import { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  Info,
  Trash2,
  Loader2,
  AlertCircle,
  X,
} from 'lucide-react';
import { getReferenceImageUrl } from '../services/api';

const ReferenceImagePicker = ({
  referenceImageId,
  onSelectReferenceTemplate,
  savedTemplates = [],
  isLoadingTemplates = false,
  onUploadTemplate,
  onDeleteTemplate,
}) => {
  const [templateName, setTemplateName] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const fileInputRef = useRef(null);

  // Clean up object URL on file change or unmount
  useEffect(() => {
    return () => {
      if (localPreviewUrl) {
        URL.revokeObjectURL(localPreviewUrl);
      }
    };
  }, [localPreviewUrl]);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setValidationError('Please choose a valid PNG, JPG, or WEBP image file.');
      return;
    }

    if (localPreviewUrl) {
      URL.revokeObjectURL(localPreviewUrl);
    }

    setValidationError('');
    setSelectedFile(file);
    setLocalPreviewUrl(URL.createObjectURL(file));

    // Pre-fill a clean default name from filename if user hasn't typed one yet
    if (!templateName.trim()) {
      const baseName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      setTemplateName(baseName);
    }

    e.target.value = '';
  };

  const clearStagedFile = () => {
    if (localPreviewUrl) {
      URL.revokeObjectURL(localPreviewUrl);
    }
    setSelectedFile(null);
    setLocalPreviewUrl('');
    setTemplateName('');
    setValidationError('');
  };

  const handleSaveTemplate = async (e) => {
    e.preventDefault();
    if (isUploading) return;

    if (!templateName.trim()) {
      setValidationError('Please enter a Reference Image Name before uploading.');
      return;
    }

    if (!selectedFile) {
      setValidationError('Please select an image file to upload.');
      return;
    }

    setValidationError('');
    setIsUploading(true);

    try {
      await onUploadTemplate(templateName.trim(), selectedFile);
      clearStagedFile();
    } catch (err) {
      setValidationError(err.message || 'Could not save reference template.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteClick = (e, tpl) => {
    e.stopPropagation();
    onDeleteTemplate(tpl);
  };

  return (
    <div className="space-y-5">
      {/* User-friendly guidance banner */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200/90">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <p>
          In <span className="font-semibold text-white">Reference Image Template</span> mode, your selected template guides the layout, color palette, and visual style while your chat prompt supplies new post content.
        </p>
      </div>

      {/* Upload New Reference Template Box */}
      <div className="space-y-3.5 rounded-xl border border-white/[0.07] bg-white/2 p-4">
        <h4 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
          Upload New Reference Template
        </h4>

        {/* Reference Image Name Input */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
            Reference Image Name <span className="text-orange-400">*</span>
          </label>
          <input
            type="text"
            value={templateName}
            onChange={(e) => {
              setTemplateName(e.target.value);
              if (validationError) setValidationError('');
            }}
            placeholder='e.g., "Dark Technology Template" or "LinkedIn Java Template"'
            className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-orange-500/60 focus:outline-none"
          />
        </div>

        {/* File Picker / Staged Preview */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleFileSelect}
          className="hidden"
        />

        {!localPreviewUrl ? (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-orange-500/35 bg-black/30 px-4 py-6 text-center transition-all hover:border-orange-400 hover:bg-orange-500/5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
              <Upload className="h-5 w-5" />
            </div>
            <p className="mt-2.5 text-xs font-semibold text-zinc-200">
              Click to choose a template image
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              Supports PNG, JPG, and WEBP
            </p>
          </button>
        ) : (
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-xl border border-orange-500/35 bg-zinc-950">
              <img
                src={localPreviewUrl}
                alt={templateName || 'Template preview'}
                className="max-h-56 w-full object-contain"
              />
              <button
                type="button"
                onClick={clearStagedFile}
                title="Remove selected image"
                className="absolute top-2.5 right-2.5 rounded-lg border border-white/15 bg-black/80 p-1.5 text-zinc-300 hover:border-red-500/40 hover:text-red-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:border-white/20 hover:text-white disabled:opacity-50"
              >
                Change Image
              </button>

              <button
                type="button"
                onClick={handleSaveTemplate}
                disabled={isUploading}
                className="flex items-center gap-2 rounded-xl bg-linear-to-r from-amber-500 to-orange-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-orange-500/20 hover:brightness-110 disabled:opacity-50"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Saving Template...</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-3.5 w-3.5" />
                    <span>Save Reference Template</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {validationError && (
          <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-950/30 px-3 py-2 text-xs text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{validationError}</span>
          </div>
        )}
      </div>

      {/* Saved Reference Templates Gallery */}
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-zinc-200">
            Saved Reference Templates ({savedTemplates.length})
          </span>
          {isLoadingTemplates && (
            <span className="flex items-center gap-1.5 text-[11px] text-orange-300">
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>Loading templates...</span>
            </span>
          )}
        </div>

        {savedTemplates.length === 0 && !isLoadingTemplates ? (
          <div className="rounded-xl border border-dashed border-white/10 bg-black/25 px-4 py-8 text-center">
            <ImageIcon className="mx-auto h-7 w-7 text-zinc-600" />
            <p className="mt-2 text-xs font-medium text-zinc-400">
              No saved reference templates yet
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              Upload a named template above to select it for your posts.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {savedTemplates.map((tpl) => {
              const isSelected = String(referenceImageId) === String(tpl.id);
              return (
                <div
                  key={tpl.id}
                  onClick={() => onSelectReferenceTemplate(tpl)}
                  className={`group relative cursor-pointer overflow-hidden rounded-xl border transition-all ${
                    isSelected
                      ? 'border-orange-500 ring-2 ring-orange-500/35'
                      : 'border-white/10 hover:border-orange-500/40'
                  }`}
                >
                  <div className="aspect-video w-full bg-zinc-950">
                    <img
                      src={getReferenceImageUrl(tpl.id)}
                      alt={tpl.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 bg-black/85 px-3 py-2.5">
                    <p
                      className={`truncate text-xs font-semibold ${
                        isSelected ? 'text-orange-300' : 'text-zinc-200'
                      }`}
                      title={tpl.name}
                    >
                      {tpl.name}
                    </p>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {isSelected && (
                        <CheckCircle2 className="h-4 w-4 text-orange-400" />
                      )}

                      {onDeleteTemplate && (
                        <button
                          type="button"
                          onClick={(e) => handleDeleteClick(e, tpl)}
                          title={`Delete ${tpl.name}`}
                          aria-label={`Delete ${tpl.name}`}
                          className="rounded-md p-1 text-zinc-400 transition-colors hover:bg-red-500/20 hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReferenceImagePicker;