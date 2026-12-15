import { useState, useEffect, useCallback, useRef } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/HeadBar';
import ChatWorkspace from './components/ChatWorkspace';
import DeleteConversationModal from './components/DeleteConversationModal';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';
import CustomDesignPromptModal from './components/CustomDesignPromptModal';
import Settings from './pages/Settings';
import HelpGuide from './pages/HelpGuide';
import Navbar from './components/landing/Navbar';
import Footer from './components/landing/Footer';
import HomePage from './pages/landing/HomePage';
import AboutPage from './pages/landing/AboutPage';
import TechnologiesPage from './pages/landing/TechnologiesPage';
import WorkflowPage from './pages/landing/WorkflowPage';
import ContactPage from './pages/landing/ContactPage';
import { formatPostDescriptionAndHashtags } from './utils/postText';
import {
  fetchConversations,
  fetchConversationById,
  createConversation,
  updateConversation,
  deleteConversation,
  fetchGeneratedHistory,
  fetchGeneratedImageBlobUrl,
  deleteGeneratedImage,
  generateCustomDesignPost,
  generateReferenceTemplatePost,
  fetchReferenceImages,
  uploadReferenceImage,
  deleteReferenceImage,
  fetchCustomDesignPrompts,
  fetchCustomDesignPromptById,
  createCustomDesignPrompt,
  updateCustomDesignPrompt,
  deleteCustomDesignPrompt,
} from './services/api';

const ACTIVE_CONVERSATION_STORAGE_KEY =
  'ai_image_studio_active_conversation_id';

const VALID_ROUTES = [
  '/',
  '/about',
  '/technologies',
  '/workflow',
  '/contact',
  '/studio',
];

function normalizeRoute(pathname) {
  if (!pathname) return '/';
  const cleaned =
    pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return VALID_ROUTES.includes(cleaned) ? cleaned : '/';
}

const persistActiveConversationId = (id) => {
  try {
    if (id !== null && id !== undefined && String(id).trim() !== '') {
      localStorage.setItem(ACTIVE_CONVERSATION_STORAGE_KEY, String(id));
    } else {
      localStorage.removeItem(ACTIVE_CONVERSATION_STORAGE_KEY);
    }
  } catch (err) {
    console.warn('Unable to persist active conversation ID:', err);
  }
};

const mergeGeneratedImageMetadata = (
  generatedImages = [],
  metadataList = []
) => {
  if (!Array.isArray(generatedImages)) return [];
  if (!Array.isArray(metadataList) || metadataList.length === 0) {
    return generatedImages;
  }

  const byId = new Map(metadataList.map((item) => [String(item.id), item]));
  return generatedImages.map((img) => {
    const fullMeta = byId.get(String(img.id));
    return fullMeta ? { ...fullMeta, ...img } : img;
  });
};

const DEFAULT_SETTINGS = {
  platform: 'LinkedIn',
  designMode: 'custom', // 'custom' | 'reference'
  defaultDesignPrompt:
    'Modern dark tech aesthetic, glowing orange and deep amber accents, clean layout, high contrast typography',
  referenceImageId: null,
  referenceImageName: '',
};

const sortConversations = (list = []) =>
  [...list].sort((a, b) => {
    const timeA = new Date(a.updatedAt || a.createdAt || 0).getTime();
    const timeB = new Date(b.updatedAt || b.createdAt || 0).getTime();
    if (timeA !== timeB) return timeB - timeA;
    return (b.id || 0) - (a.id || 0);
  });

const mapConversationImagesToMessages = (
  generatedImages = [],
  templates = []
) => {
  if (!Array.isArray(generatedImages) || generatedImages.length === 0) {
    return [];
  }

  const sorted = [...generatedImages].sort((a, b) => (a.id || 0) - (b.id || 0));

  return sorted.flatMap((item) => {
    const matchedTemplate = templates.find(
      (t) => String(t.id) === String(item.referenceImageId)
    );
    const { cleanCaption, hashtagsText } = formatPostDescriptionAndHashtags(
      item.postDescription,
      item.hashtags
    );

    return [
      {
        id: `user-${item.id}`,
        role: 'user',
        content: item.contentPrompt,
        platform: item.platform,
        designMode: item.referenceImageId ? 'reference' : 'custom',
        referenceImageName: matchedTemplate?.name || '',
      },
      {
        id: item.id,
        generatedImageId: item.id,
        pairedUserMsgId: `user-${item.id}`,
        role: 'assistant',
        contentPrompt: item.contentPrompt,
        platform: item.platform,
        imageUrl: '',
        isImageLoading: true,
        imageError: '',
        postDescription: cleanCaption,
        hashtags: hashtagsText,
        contentType: item.contentType,
        model: item.model,
        createdAt: item.createdAt,
      },
    ];
  });
};

function App() {
  // Client-side route state synced with browser URL
  const [currentRoute, setCurrentRoute] = useState(() =>
    normalizeRoute(window.location.pathname)
  );

  const navigate = useCallback((toPath) => {
    const target = normalizeRoute(toPath);
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setCurrentRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [activePage, setActivePage] = useState('chat'); // 'chat' | 'settings' | 'help'
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isBackendOnline, setIsBackendOnline] = useState(false);

  // Studio Configuration (managed in Settings & synced to Chat)
  const [studioSettings, setStudioSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('ai_image_studio_settings');
      if (!saved) return DEFAULT_SETTINGS;
      const parsed = JSON.parse(saved);
      const { ...rest } = parsed;
      return { ...DEFAULT_SETTINGS, ...rest };
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Saved Reference Templates from PostgreSQL
  const [savedTemplates, setSavedTemplates] = useState([]);
  const [isLoadingTemplates, setIsLoadingTemplates] = useState(false);

  // Saved Custom Design Quick Visual Presets from PostgreSQL
  const [customDesignPresets, setCustomDesignPresets] = useState([]);
  const [isLoadingPresets, setIsLoadingPresets] = useState(false);
  const [presetsError, setPresetsError] = useState('');
  const [presetSuccessMessage, setPresetSuccessMessage] = useState('');
  const [presetModalState, setPresetModalState] = useState({
    isOpen: false,
    mode: 'create',
    preset: null,
  });
  const [isSavingPreset, setIsSavingPreset] = useState(false);
  const [presetModalError, setPresetModalError] = useState('');
  const [presetToDelete, setPresetToDelete] = useState(null);
  const [isDeletingPreset, setIsDeletingPreset] = useState(false);
  const [deletePresetError, setDeletePresetError] = useState('');
  const [templateToDelete, setTemplateToDelete] = useState(null);
  const [isDeletingTemplate, setIsDeletingTemplate] = useState(false);
  const [deleteTemplateError, setDeleteTemplateError] = useState('');
  const presetSuccessTimerRef = useRef(null);

  // Conversation history & active chat messages
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [isLoadingConversations, setIsLoadingConversations] = useState(false);
  const [isCreatingConversation, setIsCreatingConversation] = useState(false);
  const [isLoadingConversationDetail, setIsLoadingConversationDetail] =
    useState(false);
  const [conversationError, setConversationError] = useState('');
  const [conversationToDelete, setConversationToDelete] = useState(null);
  const [isDeletingConversation, setIsDeletingConversation] = useState(false);
  const [deleteConversationError, setDeleteConversationError] = useState('');
  const [imageToDelete, setImageToDelete] = useState(null);
  const [isDeletingImage, setIsDeletingImage] = useState(false);
  const [deleteImageError, setDeleteImageError] = useState('');
  const [messages, setMessages] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [failedRequest, setFailedRequest] = useState(null);

  const blobUrlsRef = useRef(new Set());
  const conversationLoadAbortRef = useRef(null);

  const trackBlobUrl = useCallback((url) => {
    if (url && typeof url === 'string' && url.startsWith('blob:')) {
      blobUrlsRef.current.add(url);
    }
  }, []);

  const revokeTrackedBlobUrls = useCallback(() => {
    blobUrlsRef.current.forEach((url) => {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // Ignore already-revoked object URLs
      }
    });
    blobUrlsRef.current.clear();
  }, []);

  useEffect(() => {
    return () => {
      conversationLoadAbortRef.current?.abort();
      revokeTrackedBlobUrls();
      if (presetSuccessTimerRef.current) {
        clearTimeout(presetSuccessTimerRef.current);
      }
    };
  }, [revokeTrackedBlobUrls]);

  const loadConversationWithBlobs = useCallback(
    async (conversationId, { templatesList = [], signal } = {}) => {
      const [detail, metadataList] = await Promise.all([
        fetchConversationById(conversationId),
        fetchGeneratedHistory().catch(() => []),
      ]);

      if (signal?.aborted) return null;

      const enrichedImages = mergeGeneratedImageMetadata(
        detail?.generatedImages || [],
        metadataList
      );
      const enrichedDetail = {
        ...detail,
        generatedImages: enrichedImages,
      };

      revokeTrackedBlobUrls();
      setActiveConversation(enrichedDetail);
      persistActiveConversationId(enrichedDetail.id);

      setMessages(
        mapConversationImagesToMessages(enrichedImages, templatesList)
      );

      setConversations((prev) =>
        sortConversations(
          prev.map((item) =>
            String(item.id) === String(enrichedDetail.id)
              ? { ...item, ...enrichedDetail }
              : item
          )
        )
      );

      // Fetch binary Blob for each generated image ID in parallel
      await Promise.allSettled(
        enrichedImages.map(async (img) => {
          if (signal?.aborted) return;

          try {
            const blobUrl = await fetchGeneratedImageBlobUrl(img.id, signal);
            if (signal?.aborted) {
              URL.revokeObjectURL(blobUrl);
              return;
            }

            trackBlobUrl(blobUrl);
            setMessages((prev) =>
              prev.map((msg) =>
                msg.role === 'assistant' && String(msg.id) === String(img.id)
                  ? {
                      ...msg,
                      imageUrl: blobUrl,
                      isImageLoading: false,
                      imageError: '',
                    }
                  : msg
              )
            );
          } catch (imgErr) {
            if (imgErr?.name === 'AbortError' || signal?.aborted) return;
            setMessages((prev) =>
              prev.map((msg) =>
                msg.role === 'assistant' && String(msg.id) === String(img.id)
                  ? {
                      ...msg,
                      imageUrl: '',
                      isImageLoading: false,
                      imageError:
                        imgErr?.message ||
                        'Unable to retrieve generated image.',
                    }
                  : msg
              )
            );
          }
        })
      );

      return enrichedDetail;
    },
    [revokeTrackedBlobUrls, trackBlobUrl]
  );

  // Persist settings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        'ai_image_studio_settings',
        JSON.stringify(studioSettings)
      );
    } catch (err) {
      console.error('Failed to save studio settings:', err);
    }
  }, [studioSettings]);

  // Load conversations, reference templates, and restore active conversation on mount.
  useEffect(() => {
    let isCancelled = false;
    const restoreController = new AbortController();
    conversationLoadAbortRef.current = restoreController;

    const loadInitialData = async () => {
      setIsLoadingConversations(true);
      setIsLoadingTemplates(true);
      setConversationError('');

      try {
        const [concList, templates] = await Promise.all([
          fetchConversations(),
          fetchReferenceImages(),
        ]);

        if (isCancelled) return;

        const sortedConversations = sortConversations(concList);
        const sortedTemplates = [...templates].sort(
          (a, b) => (b.id || 0) - (a.id || 0)
        );

        setConversations(sortedConversations);
        setSavedTemplates(sortedTemplates);
        setIsBackendOnline(true);

        // Restore previously active conversation after browser refresh and re-fetch Blobs
        let savedConcId = null;
        try {
          savedConcId = localStorage.getItem(ACTIVE_CONVERSATION_STORAGE_KEY);
        } catch {
          savedConcId = null;
        }

        if (savedConcId) {
          const exists = sortedConversations.some(
            (c) => String(c.id) === String(savedConcId)
          );
          if (exists) {
            setIsLoadingConversationDetail(true);
            try {
              await loadConversationWithBlobs(savedConcId, {
                templatesList: sortedTemplates,
                signal: restoreController.signal,
              });
            } catch (restoreErr) {
              if (restoreErr?.name !== 'AbortError' && !isCancelled) {
                console.warn(
                  'Failed to restore active conversation:',
                  restoreErr.message
                );
                persistActiveConversationId(null);
              }
            } finally {
              if (!isCancelled) {
                setIsLoadingConversationDetail(false);
              }
            }
          } else {
            persistActiveConversationId(null);
          }
        }
      } catch (err) {
        if (!isCancelled) {
          console.warn('Initial data load failed:', err.message);
          setIsBackendOnline(false);
          setConversationError(
            err.message || 'Unable to load conversation history.'
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingConversations(false);
          setIsLoadingTemplates(false);
        }
      }
    };

    loadInitialData();

    return () => {
      isCancelled = true;
      restoreController.abort();
    };
  }, [loadConversationWithBlobs]);

  const loadCustomDesignPresets = useCallback(async () => {
    setIsLoadingPresets(true);
    setPresetsError('');
    try {
      const presets = await fetchCustomDesignPrompts();
      setCustomDesignPresets(presets);
    } catch (err) {
      setPresetsError(
        err?.message || 'Unable to load quick visual presets.'
      );
    } finally {
      setIsLoadingPresets(false);
    }
  }, []);

  useEffect(() => {
    loadCustomDesignPresets();
  }, [loadCustomDesignPresets]);

  useEffect(() => {
    if (currentRoute === '/studio' && activePage === 'settings') {
      loadCustomDesignPresets();
    }
  }, [currentRoute, activePage, loadCustomDesignPresets]);

  const showPresetSuccess = useCallback((message) => {
    if (presetSuccessTimerRef.current) {
      clearTimeout(presetSuccessTimerRef.current);
    }
    setPresetSuccessMessage(message);
    presetSuccessTimerRef.current = setTimeout(() => {
      setPresetSuccessMessage('');
    }, 3000);
  }, []);

  const handleOpenCreatePreset = useCallback(() => {
    setPresetModalError('');
    setPresetModalState({ isOpen: true, mode: 'create', preset: null });
  }, []);

  const handleOpenEditPreset = useCallback((preset) => {
    setPresetModalError('');
    setPresetModalState({ isOpen: true, mode: 'edit', preset });
  }, []);

  const handleClosePresetModal = useCallback(() => {
    if (isSavingPreset) return;
    setPresetModalState({ isOpen: false, mode: 'create', preset: null });
    setPresetModalError('');
  }, [isSavingPreset]);

  const handleSubmitPresetModal = async ({ name, designPrompt }) => {
    if (isSavingPreset) return;

    setIsSavingPreset(true);
    setPresetModalError('');

    try {
      if (presetModalState.mode === 'edit' && presetModalState.preset?.id) {
        await updateCustomDesignPrompt(presetModalState.preset.id, {
          name,
          designPrompt,
        });
        await loadCustomDesignPresets();
        setPresetModalState({ isOpen: false, mode: 'create', preset: null });
        showPresetSuccess(`"${name}" updated.`);
      } else {
        await createCustomDesignPrompt({ name, designPrompt });
        await loadCustomDesignPresets();
        setPresetModalState({ isOpen: false, mode: 'create', preset: null });
        showPresetSuccess(`"${name}" added to Quick Visual Presets.`);
      }
      setIsBackendOnline(true);
    } catch (err) {
      setPresetModalError(
        err?.message || 'Unable to save custom design prompt.'
      );
    } finally {
      setIsSavingPreset(false);
    }
  };

  const handleRequestDeletePreset = useCallback((preset) => {
    setDeletePresetError('');
    setPresetToDelete(preset);
  }, []);

  const handleCancelDeletePreset = useCallback(() => {
    if (isDeletingPreset) return;
    setPresetToDelete(null);
    setDeletePresetError('');
  }, [isDeletingPreset]);

  const handleConfirmDeletePreset = async () => {
    if (!presetToDelete?.id || isDeletingPreset) return;

    const deletedName =
      presetToDelete.name ||
      presetToDelete.label ||
      presetToDelete.title ||
      'Preset';
    setIsDeletingPreset(true);
    setDeletePresetError('');

    try {
      await deleteCustomDesignPrompt(presetToDelete.id);
      await loadCustomDesignPresets();
      setIsBackendOnline(true);
      setPresetToDelete(null);
      showPresetSuccess(`"${deletedName}" deleted.`);
    } catch (err) {
      setDeletePresetError(
        err?.message || 'Unable to delete custom design prompt.'
      );
    } finally {
      setIsDeletingPreset(false);
    }
  };

  const handleRefreshConversations = useCallback(async () => {
    setIsLoadingConversations(true);
    setConversationError('');
    try {
      const concList = await fetchConversations();
      setConversations(sortConversations(concList));
      setIsBackendOnline(true);
    } catch (err) {
      setConversationError(
        err.message || 'Unable to refresh conversation history.'
      );
      setIsBackendOnline(false);
    } finally {
      setIsLoadingConversations(false);
    }
  }, []);

  const handleResetSettings = () => {
    setStudioSettings(DEFAULT_SETTINGS);
  };

  // Upload named reference template to Spring Boot -> PostgreSQL
  const handleUploadTemplate = async (name, file) => {
    await uploadReferenceImage(name, file);
    const updated = await fetchReferenceImages();
    const sorted = [...updated].sort((a, b) => (b.id || 0) - (a.id || 0));
    setSavedTemplates(sorted);

    const newest = sorted.find((item) => item.name === name) || sorted[0];
    if (newest) {
      setStudioSettings((prev) => ({
        ...prev,
        designMode: 'reference',
        referenceImageId: newest.id,
        referenceImageName: newest.name,
      }));
    }
  };

  // Delete saved reference template (with custom confirmation modal)
  const handleRequestDeleteTemplate = useCallback((tpl) => {
    setDeleteTemplateError('');
    setTemplateToDelete(tpl);
  }, []);

  const handleCancelDeleteTemplate = useCallback(() => {
    if (isDeletingTemplate) return;
    setTemplateToDelete(null);
    setDeleteTemplateError('');
  }, [isDeletingTemplate]);

  const handleConfirmDeleteTemplate = async () => {
    if (!templateToDelete?.id || isDeletingTemplate) return;

    const idToDelete = templateToDelete.id;
    setIsDeletingTemplate(true);
    setDeleteTemplateError('');

    try {
      await deleteReferenceImage(idToDelete);
      setIsBackendOnline(true);
      setSavedTemplates((prev) =>
        prev.filter((item) => String(item.id) !== String(idToDelete))
      );

      if (String(studioSettings.referenceImageId) === String(idToDelete)) {
        setStudioSettings((prev) => ({
          ...prev,
          referenceImageId: null,
          referenceImageName: '',
        }));
      }

      setTemplateToDelete(null);
    } catch (err) {
      setDeleteTemplateError(
        err?.message || 'Unable to delete reference template.'
      );
    } finally {
      setIsDeletingTemplate(false);
    }
  };

  const handleCreateConversation = async (customTitle) => {
    if (isCreatingConversation) return;
    const title = customTitle?.trim() || 'New Conversation';

    setIsCreatingConversation(true);
    setConversationError('');
    setError('');
    setFailedRequest(null);
    setImageToDelete(null);
    setDeleteImageError('');

    try {
      const created = await createConversation(title);
      setIsBackendOnline(true);

      let fullConversation = created;
      if (created?.id) {
        try {
          fullConversation = await fetchConversationById(created.id);
        } catch {
          fullConversation = created;
        }
      }

      try {
        const updatedList = await fetchConversations();
        setConversations(sortConversations(updatedList));
      } catch {
        if (fullConversation?.id) {
          setConversations((prev) =>
            sortConversations([
              fullConversation,
              ...prev.filter((c) => c.id !== fullConversation.id),
            ])
          );
        }
      }

      conversationLoadAbortRef.current?.abort();
      revokeTrackedBlobUrls();

      setActiveConversation(fullConversation);
      persistActiveConversationId(fullConversation?.id);
      setMessages([]);
      setActivePage('chat');
    } catch (err) {
      setConversationError(err.message || 'Unable to create conversation.');
    } finally {
      setIsCreatingConversation(false);
    }
  };

  const handleSelectConversation = async (conc) => {
    if (!conc?.id) return;

    conversationLoadAbortRef.current?.abort();
    const controller = new AbortController();
    conversationLoadAbortRef.current = controller;

    setConversationError('');
    setError('');
    setFailedRequest(null);
    setImageToDelete(null);
    setDeleteImageError('');
    setIsLoadingConversationDetail(true);
    setActivePage('chat');

    try {
      await loadConversationWithBlobs(conc.id, {
        templatesList: savedTemplates,
        signal: controller.signal,
      });
      setIsBackendOnline(true);
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setConversationError(
        err.message || 'Unable to open the selected conversation.'
      );
    } finally {
      if (conversationLoadAbortRef.current === controller) {
        setIsLoadingConversationDetail(false);
      }
    }
  };

  const handleRetryImage = async (imageId) => {
    if (!imageId) return;

    setMessages((prev) =>
      prev.map((msg) =>
        msg.role === 'assistant' && String(msg.id) === String(imageId)
          ? { ...msg, isImageLoading: true, imageError: '' }
          : msg
      )
    );

    try {
      const blobUrl = await fetchGeneratedImageBlobUrl(imageId);
      trackBlobUrl(blobUrl);
      setIsBackendOnline(true);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.role === 'assistant' && String(msg.id) === String(imageId)
            ? {
                ...msg,
                imageUrl: blobUrl,
                isImageLoading: false,
                imageError: '',
              }
            : msg
        )
      );
    } catch (err) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.role === 'assistant' && String(msg.id) === String(imageId)
            ? {
                ...msg,
                imageUrl: '',
                isImageLoading: false,
                imageError:
                  err?.message || 'Unable to retrieve generated image.',
              }
            : msg
        )
      );
    }
  };

  const handleRenameConversation = async (id, newTitle) => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;

    setConversationError('');
    try {
      const updated = await updateConversation(id, trimmed);
      setIsBackendOnline(true);

      setConversations((prev) =>
        sortConversations(
          prev.map((item) =>
            String(item.id) === String(id)
              ? { ...item, ...updated, title: updated?.title || trimmed }
              : item
          )
        )
      );

      if (String(activeConversation?.id) === String(id)) {
        setActiveConversation((prev) =>
          prev
            ? { ...prev, ...updated, title: updated?.title || trimmed }
            : prev
        );
      }
    } catch (err) {
      setConversationError(err.message || 'Unable to rename conversation.');
      throw err;
    }
  };

  const handleRequestDeleteConversation = (conc) => {
    setDeleteConversationError('');
    setConversationToDelete(conc);
  };

  const handleCancelDeleteConversation = useCallback(() => {
    if (isDeletingConversation) return;
    setConversationToDelete(null);
    setDeleteConversationError('');
  }, [isDeletingConversation]);

  const handleConfirmDeleteConversation = async () => {
    if (!conversationToDelete?.id || isDeletingConversation) return;

    const idToDelete = conversationToDelete.id;
    setIsDeletingConversation(true);
    setDeleteConversationError('');

    try {
      await deleteConversation(idToDelete);
      setIsBackendOnline(true);

      setConversations((prev) =>
        prev.filter((item) => String(item.id) !== String(idToDelete))
      );

      if (String(activeConversation?.id) === String(idToDelete)) {
        conversationLoadAbortRef.current?.abort();
        revokeTrackedBlobUrls();
        setActiveConversation(null);
        persistActiveConversationId(null);
        setMessages([]);
        setError('');
        setFailedRequest(null);
        setImageToDelete(null);
        setDeleteImageError('');
      }

      setConversationToDelete(null);
    } catch (err) {
      setDeleteConversationError(
        err.message || 'Unable to delete conversation. Please try again.'
      );
    } finally {
      setIsDeletingConversation(false);
    }
  };

  const handleRequestDeleteGeneratedImage = useCallback((msg) => {
    const targetId = msg?.generatedImageId;
    if (targetId === null || targetId === undefined) return;
    setDeleteImageError('');
    setImageToDelete(msg);
  }, []);

  const handleCancelDeleteGeneratedImage = useCallback(() => {
    if (isDeletingImage) return;
    setImageToDelete(null);
    setDeleteImageError('');
  }, [isDeletingImage]);

  const handleConfirmDeleteGeneratedImage = async () => {
    const targetImageId = imageToDelete?.generatedImageId;
    if (
      targetImageId === null ||
      targetImageId === undefined ||
      isDeletingImage
    ) {
      return;
    }

    setIsDeletingImage(true);
    setDeleteImageError('');

    try {
      await deleteGeneratedImage(targetImageId);
      setIsBackendOnline(true);

      if (
        imageToDelete.imageUrl &&
        typeof imageToDelete.imageUrl === 'string' &&
        imageToDelete.imageUrl.startsWith('blob:')
      ) {
        try {
          URL.revokeObjectURL(imageToDelete.imageUrl);
        } catch {
          // Ignore already-revoked object URL
        }
        blobUrlsRef.current.delete(imageToDelete.imageUrl);
      }

      const pairedUserMsgId =
        imageToDelete.pairedUserMsgId || `user-${targetImageId}`;

      setMessages((prev) =>
        prev.filter(
          (msg) =>
            !(
              (msg.role === 'assistant' &&
                String(msg.generatedImageId ?? msg.id) ===
                  String(targetImageId)) ||
              (msg.role === 'user' && msg.id === pairedUserMsgId)
            )
        )
      );

      if (activeConversation?.id) {
        const currentConvId = activeConversation.id;
        setActiveConversation((prev) =>
          prev
            ? {
                ...prev,
                generatedImages: Array.isArray(prev.generatedImages)
                  ? prev.generatedImages.filter(
                      (img) => String(img.id) !== String(targetImageId)
                    )
                  : prev.generatedImages,
              }
            : prev
        );

        setConversations((prev) =>
          prev.map((conv) =>
            String(conv.id) === String(currentConvId) &&
            Array.isArray(conv.generatedImages)
              ? {
                  ...conv,
                  generatedImages: conv.generatedImages.filter(
                    (img) => String(img.id) !== String(targetImageId)
                  ),
                }
              : conv
          )
        );
      }

      setImageToDelete(null);
    } catch (err) {
      if (err?.isNetworkError || err?.name === 'TypeError') {
        setIsBackendOnline(false);
      }
      setDeleteImageError(
        err?.message ||
          'Unable to delete this generated image. Please try again.'
      );
    } finally {
      setIsDeletingImage(false);
    }
  };

  // Core Generation Runner with resilient error recovery & retry support
  const runGeneration = async ({
    contentPrompt,
    settingsSnapshot,
    existingUserMsgId = null,
    overrideConversationId = null,
    isRetry = false,
  }) => {
    if (isGenerating) return;

    if (!isRetry) {
      setError('');
      setFailedRequest(null);
    }

    if (
      settingsSnapshot.designMode === 'reference' &&
      !settingsSnapshot.referenceImageId
    ) {
      setError(
        'Please select or upload a Reference Image Template in Studio Settings before generating.'
      );
      setFailedRequest(null);
      return;
    }

    const shouldReuseUserMsg =
      Boolean(existingUserMsgId) &&
      messages.some((msg) => msg.id === existingUserMsgId);
    const userMsgId = existingUserMsgId || `user-${Date.now()}`;

    if (!shouldReuseUserMsg) {
      const userMsg = {
        id: userMsgId,
        role: 'user',
        content: contentPrompt,
        platform: settingsSnapshot.platform,
        designMode: settingsSnapshot.designMode,
        referenceImageName: settingsSnapshot.referenceImageName,
      };
      setMessages((prev) => [...prev, userMsg]);
    }

    setIsGenerating(true);

    let resolvedConversationId =
      overrideConversationId ?? activeConversation?.id ?? null;

    try {
      // Ensure a valid conversationId exists before calling generation APIs
      if (
        resolvedConversationId === null ||
        resolvedConversationId === undefined ||
        String(resolvedConversationId).trim() === ''
      ) {
        const autoTitle =
          contentPrompt.length > 48
            ? `${contentPrompt.slice(0, 48).trim()}...`
            : contentPrompt;
        const created = await createConversation(autoTitle);

        if (!created?.id) {
          throw new Error(
            'Unable to create a conversation before generating. No valid conversation ID returned.'
          );
        }

        resolvedConversationId = created.id;
        setActiveConversation(created);
        persistActiveConversationId(created.id);
        setConversations((prev) =>
          sortConversations([
            created,
            ...prev.filter((c) => String(c.id) !== String(created.id)),
          ])
        );
      }

      const result =
        settingsSnapshot.designMode === 'reference'
          ? await generateReferenceTemplatePost({
              contentPrompt,
              platform: settingsSnapshot.platform,
              referenceImageId: settingsSnapshot.referenceImageId,
              conversationId: resolvedConversationId,
            })
          : await generateCustomDesignPost({
              contentPrompt,
              designPrompt: settingsSnapshot.defaultDesignPrompt,
              platform: settingsSnapshot.platform,
              conversationId: resolvedConversationId,
            });

      setIsBackendOnline(true);
      setError('');
      setFailedRequest(null);

      if (result.conversation) {
        setActiveConversation(result.conversation);
        try {
          const refreshedList = await fetchConversations();
          setConversations(sortConversations(refreshedList));
        } catch {
          setConversations((prev) =>
            sortConversations(
              prev.map((item) =>
                String(item.id) === String(result.conversation.id)
                  ? { ...item, ...result.conversation }
                  : item
              )
            )
          );
        }
      }

      const record = result.record;
      trackBlobUrl(result.imageUrl);

      const { cleanCaption, hashtagsText } = formatPostDescriptionAndHashtags(
        record?.postDescription || 'Post generated successfully.',
        record?.hashtags || ''
      );

      const assistantMsg = {
        id: record?.id || `gen-${Date.now()}`,
        generatedImageId: record?.id ?? null,
        pairedUserMsgId: userMsgId,
        role: 'assistant',
        contentPrompt,
        platform: record?.platform || settingsSnapshot.platform,
        imageUrl: result.imageUrl,
        isImageLoading: false,
        imageError: '',
        postDescription: cleanCaption,
        hashtags: hashtagsText,
        contentType: record?.contentType || result.contentType,
        model: record?.model || '',
        createdAt: record?.createdAt || new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Generation error:', err);

      const isNetworkFailure =
        Boolean(err?.isNetworkError) || err?.name === 'TypeError';
      if (isNetworkFailure) {
        setIsBackendOnline(false);
      }

      const friendlyMessage = isNetworkFailure
        ? err?.isNetworkError
          ? err.message
          : 'Unable to reach the backend server. Please check that the server is running and try again.'
        : err?.message ||
          'Unable to generate the post right now. Your conversation is preserved—please try again.';

      setError(friendlyMessage);
      setFailedRequest({
        contentPrompt,
        settingsSnapshot,
        userMsgId,
        conversationId: resolvedConversationId,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  // Main Generation Handler (Multipart FormData + conversationId)
  const handleSendPrompt = async (contentPrompt) => {
    await runGeneration({
      contentPrompt,
      settingsSnapshot: { ...studioSettings },
    });
  };

  // Retry Handler for the last failed generation in the current conversation
  const handleRetryGeneration = async () => {
    if (!failedRequest || isGenerating) return;
    await runGeneration({
      contentPrompt: failedRequest.contentPrompt,
      settingsSnapshot: failedRequest.settingsSnapshot,
      existingUserMsgId: failedRequest.userMsgId,
      overrideConversationId: failedRequest.conversationId,
      isRetry: true,
    });
  };

  // RENDER FLARE_AI STUDIO WHEN ROUTE IS /studio
  if (currentRoute === '/studio') {
    return (
      <div className="solar-flare-bg flex h-screen w-full overflow-hidden text-zinc-100">
        {/* Floating Left Sidebar */}
        <Sidebar
          activePage={activePage}
          onSelectPage={setActivePage}
          conversations={conversations}
          activeConversationId={activeConversation?.id}
          isLoadingConversations={isLoadingConversations}
          isCreatingConversation={isCreatingConversation}
          conversationError={conversationError}
          onCreateConversation={handleCreateConversation}
          onSelectConversation={handleSelectConversation}
          onRenameConversation={handleRenameConversation}
          onRequestDeleteConversation={handleRequestDeleteConversation}
          onRefreshConversations={handleRefreshConversations}
          onBackToWebsite={() => navigate('/')}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Right Main Content Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar
            activePage={activePage}
            isBackendOnline={isBackendOnline}
            selectedPlatform={studioSettings.platform}
            onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
            onQuickOpenSettings={() => setActivePage('settings')}
          />

          {/* Dynamic Page View */}
          <main className="relative flex-1 overflow-y-auto px-4 pb-5 sm:px-8">
            {activePage === 'chat' && (
              <ChatWorkspace
                studioSettings={studioSettings}
                activeConversation={activeConversation}
                isLoadingConversation={isLoadingConversationDetail}
                messages={messages}
                isGenerating={isGenerating}
                error={error}
                canRetry={Boolean(failedRequest)}
                onRetry={handleRetryGeneration}
                onRetryImage={handleRetryImage}
                onRequestDeleteImage={handleRequestDeleteGeneratedImage}
                onSendPrompt={handleSendPrompt}
                onOpenSettings={() => setActivePage('settings')}
              />
            )}

            {activePage === 'settings' && (
              <Settings
                studioSettings={studioSettings}
                onUpdateSettings={setStudioSettings}
                onResetSettings={handleResetSettings}
                customDesignPresets={customDesignPresets}
                isLoadingPresets={isLoadingPresets}
                presetsError={presetsError}
                presetSuccessMessage={presetSuccessMessage}
                onRefreshPresets={loadCustomDesignPresets}
                onAddPreset={handleOpenCreatePreset}
                onEditPreset={handleOpenEditPreset}
                onDeletePreset={handleRequestDeletePreset}
                savedTemplates={savedTemplates}
                isLoadingTemplates={isLoadingTemplates}
                onUploadTemplate={handleUploadTemplate}
                onDeleteTemplate={handleRequestDeleteTemplate}
                onBackToChat={() => setActivePage('chat')}
              />
            )}

            {activePage === 'help' && (
              <HelpGuide
                onStartCreating={() => setActivePage('chat')}
                onOpenSettings={() => setActivePage('settings')}
              />
            )}
          </main>
        </div>

        <DeleteConversationModal
          conversation={conversationToDelete}
          isDeleting={isDeletingConversation}
          error={deleteConversationError}
          onCancel={handleCancelDeleteConversation}
          onConfirm={handleConfirmDeleteConversation}
        />

        {presetModalState.isOpen && (
          <CustomDesignPromptModal
            key={`${presetModalState.mode}-${presetModalState.preset?.id ?? 'new'}`}
            mode={presetModalState.mode}
            initialPreset={presetModalState.preset}
            onLoadPresetDetail={fetchCustomDesignPromptById}
            isSaving={isSavingPreset}
            apiError={presetModalError}
            onClose={handleClosePresetModal}
            onSubmit={handleSubmitPresetModal}
          />
        )}

        <ConfirmDeleteModal
          isOpen={Boolean(presetToDelete)}
          title="Delete custom design prompt"
          subtitle="This action cannot be undone."
          itemName={
            presetToDelete?.name ||
            presetToDelete?.label ||
            presetToDelete?.title ||
            'Preset'
          }
          description="This preset will be permanently removed from Quick Visual Presets."
          isDeleting={isDeletingPreset}
          error={deletePresetError}
          onCancel={handleCancelDeletePreset}
          onConfirm={handleConfirmDeletePreset}
        />

        <ConfirmDeleteModal
          isOpen={Boolean(templateToDelete)}
          title="Delete reference template"
          subtitle="This action cannot be undone."
          itemName={templateToDelete?.name || 'Reference Template'}
          description="This reference template will be permanently removed from your saved templates."
          isDeleting={isDeletingTemplate}
          error={deleteTemplateError}
          onCancel={handleCancelDeleteTemplate}
          onConfirm={handleConfirmDeleteTemplate}
        />

        <ConfirmDeleteModal
          isOpen={Boolean(imageToDelete)}
          title="Delete Generated Image?"
          subtitle=""
          message="Are you sure you want to permanently delete this generated image? This action cannot be undone."
          isDeleting={isDeletingImage}
          error={deleteImageError}
          onCancel={handleCancelDeleteGeneratedImage}
          onConfirm={handleConfirmDeleteGeneratedImage}
        />
      </div>
    );
  }

  // RENDER FLARE_AI LANDING WEBSITE (/, /about, /technologies, /workflow, /contact)
  return (
    <div className="solar-flare-bg flex min-h-screen flex-col text-zinc-100">
      <Navbar currentPath={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        {currentRoute === '/' && <HomePage onNavigate={navigate} />}
        {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
        {currentRoute === '/technologies' && <TechnologiesPage />}
        {currentRoute === '/workflow' && <WorkflowPage onNavigate={navigate} />}
        {currentRoute === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
