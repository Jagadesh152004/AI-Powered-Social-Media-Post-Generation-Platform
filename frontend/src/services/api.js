const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
).replace(/\/+$/, '');

/**
 * Formats HTTP status and backend messages into user-friendly errors.
 */
function formatFriendlyApiError(status, rawMessage) {
  const clean = (rawMessage || '').trim();

  if (status >= 500) {
    return clean && clean !== 'Internal Server Error'
      ? `Server error (${status}): ${clean}. Please try again.`
      : `The server encountered an error while generating your post (${status}). Please try again.`;
  }

  if (status === 404) {
    return clean || 'Requested endpoint or resource was not found (404).';
  }

  if (status === 400) {
    return clean || 'Invalid request (400). Please check your prompt and settings.';
  }

  return clean || `Request failed (${status})`;
}

/**
 * Helper to extract an informative error message from a failed Spring Boot response.
 */
async function extractApiError(response) {
  try {
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const errJson = await response.json();
      const raw = errJson.message || errJson.error || JSON.stringify(errJson);
      return formatFriendlyApiError(response.status, raw);
    }
    const text = await response.text();
    return formatFriendlyApiError(response.status, text);
  } catch {
    return formatFriendlyApiError(response.status, '');
  }
}

/**
 * Fetches all previously generated post records.
 * GET /api/generated-images
 */
export async function fetchGeneratedHistory() {
  const response = await fetch(`${API_BASE_URL}/api/generated-images`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

/**
 * Fetches all conversations from the backend.
 * GET /api/conversations
 */
export async function fetchConversations() {
  const response = await fetch(`${API_BASE_URL}/api/conversations`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

/**
 * Fetches a single conversation and its generated image summaries by ID.
 * GET /api/conversations/{id}
 */
export async function fetchConversationById(id) {
  const response = await fetch(`${API_BASE_URL}/api/conversations/${id}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  return await response.json();
}

/**
 * Creates a new conversation.
 * POST /api/conversations
 */
export async function createConversation(title) {
  const response = await fetch(`${API_BASE_URL}/api/conversations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ title: title.trim() }),
  });

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return await response.json();
  }
  const text = await response.text();
  return text ? { title: title.trim(), message: text } : { title: title.trim() };
}

/**
 * Renames an existing conversation.
 * PUT /api/conversations/{id}
 */
export async function updateConversation(id, title) {
  const response = await fetch(`${API_BASE_URL}/api/conversations/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ title: title.trim() }),
  });

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return await response.json();
  }
  const text = await response.text();
  return text ? { id, title: title.trim(), message: text } : { id, title: title.trim() };
}

/**
 * Deletes a conversation without deleting its generated images.
 * DELETE /api/conversations/{id}
 */
export async function deleteConversation(id) {
  const response = await fetch(`${API_BASE_URL}/api/conversations/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return await response.json();
  }
  return await response.text();
}

/**
 * Returns the image URL for a generated post record.
 * GET /api/generated-images/{id}/image
 */
export function getGeneratedImageUrl(id) {
  return `${API_BASE_URL}/api/generated-images/${id}/image`;
}

/**
 * Deletes an individual generated image by its ID.
 * DELETE /api/generated-images/{id}
 */
export async function deleteGeneratedImage(id) {
  if (id === null || id === undefined || String(id).trim() === '') {
    throw new Error('A valid generated image ID is required.');
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/generated-images/${id}`, {
      method: 'DELETE',
    });
  } catch (networkErr) {
    const err = new Error(
      `Unable to reach the backend at ${API_BASE_URL}. Please check your connection and try again.`
    );
    err.isNetworkError = true;
    err.cause = networkErr;
    throw err;
  }

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return await response.json();
  }
  return await response.text();
}

/**
 * Fetches binary image bytes for a generated image ID as a Blob
 * and converts it into a temporary object URL.
 * GET /api/generated-images/{id}/image
 */
export async function fetchGeneratedImageBlobUrl(id, signal) {
  if (id === null || id === undefined || String(id).trim() === '') {
    throw new Error('A valid generated image ID is required.');
  }

  let response;
  try {
    response = await fetch(getGeneratedImageUrl(id), {
      method: 'GET',
      signal,
    });
  } catch (networkErr) {
    if (networkErr?.name === 'AbortError') {
      throw networkErr;
    }
    const err = new Error(
      `Unable to fetch image #${id} from ${API_BASE_URL}. Please check your backend connection.`
    );
    err.isNetworkError = true;
    err.cause = networkErr;
    throw err;
  }

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType && !contentType.toLowerCase().startsWith('image/')) {
    throw new Error(
      `Unexpected response when loading image #${id}: expected image data.`
    );
  }

  const imageBlob = await response.blob();
  if (!imageBlob || imageBlob.size === 0) {
    throw new Error(`Image #${id} returned empty binary data.`);
  }

  return URL.createObjectURL(imageBlob);
}

/**
 * Shared multipart image generation handler.
 * Lets the browser set the multipart/form-data Content-Type boundary automatically.
 */
async function submitMultipartGeneration(
  endpoint,
  formData,
  { contentPrompt, platform, conversationId }
) {
  if (
    conversationId === null ||
    conversationId === undefined ||
    String(conversationId).trim() === ''
  ) {
    throw new Error(
      'A valid conversation ID is required before generating an image.'
    );
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      body: formData,
    });
  } catch (networkErr) {
    const err = new Error(
      `Unable to connect to the backend at ${API_BASE_URL}. Please check that the server is running and try again.`
    );
    err.isNetworkError = true;
    err.cause = networkErr;
    throw err;
  }

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.toLowerCase().startsWith('image/')) {
    let unexpectedBody = '';
    try {
      unexpectedBody = contentType.includes('application/json')
        ? JSON.stringify(await response.json())
        : await response.text();
    } catch {
      // Ignore unreadable body and fall back to generic message
    }
    throw new Error(
      unexpectedBody
        ? `Unexpected server response instead of an image: ${unexpectedBody}`
        : 'Unexpected response from server: expected a PNG image.'
    );
  }

  const imageBlob = await response.blob();
  if (!imageBlob || imageBlob.size === 0) {
    throw new Error(
      'The server returned an empty image response. Please try again.'
    );
  }

  const objectUrl = URL.createObjectURL(imageBlob);

  let updatedConversation = null;
  let matchedRecord = null;
  try {
    updatedConversation = await fetchConversationById(conversationId);
    matchedRecord = findMatchingRecord(
      updatedConversation?.generatedImages || [],
      contentPrompt,
      platform
    );
  } catch (convErr) {
    console.warn(
      'Image generated, but conversation metadata refresh failed:',
      convErr
    );
  }

  return {
    imageUrl: objectUrl,
    contentType,
    record: matchedRecord,
    conversation: updatedConversation,
  };
}

/**
 * Generates a social media post using Custom Design mode.
 * POST /api/cloudflare/generate-post (multipart/form-data)
 */
export async function generateCustomDesignPost({
  contentPrompt,
  designPrompt,
  platform,
  conversationId,
}) {
  const formData = new FormData();
  formData.append('contentPrompt', contentPrompt);
  formData.append('designPrompt', designPrompt || '');
  formData.append('platform', platform);
  formData.append('conversationId', String(conversationId ?? '').trim());

  return submitMultipartGeneration('/api/cloudflare/generate-post', formData, {
    contentPrompt,
    platform,
    conversationId,
  });
}

/**
 * Generates a social media post using a saved Reference Image Template.
 * POST /api/cloudflare/generate-post-with-reference (multipart/form-data)
 */
export async function generateReferenceTemplatePost({
  contentPrompt,
  platform,
  referenceImageId,
  conversationId,
}) {
  const formData = new FormData();
  formData.append('contentPrompt', contentPrompt);
  formData.append('platform', platform);
  formData.append('referenceImageId', String(referenceImageId ?? '').trim());
  formData.append('conversationId', String(conversationId ?? '').trim());

  return submitMultipartGeneration(
    '/api/cloudflare/generate-post-with-reference',
    formData,
    {
      contentPrompt,
      platform,
      conversationId,
    }
  );
}

/**
 * Uploads a named reference template image to PostgreSQL.
 * POST /api/reference-images (multipart/form-data: name, image)
 */
export async function uploadReferenceImage(name, file) {
  const formData = new FormData();
  formData.append('name', name.trim());
  formData.append('image', file);

  const response = await fetch(`${API_BASE_URL}/api/reference-images`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  return await response.text();
}

/**
 * Retrieves all saved reference templates (id, name, contentType).
 * GET /api/reference-images
 */
export async function fetchReferenceImages() {
  const response = await fetch(`${API_BASE_URL}/api/reference-images`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

/**
 * Shared JSON/DELETE helper for Custom Design Prompts CRUD.
 */
async function requestCustomDesignPrompts(path = '', options = {}) {
  const url = `${API_BASE_URL}/api/custom-design-prompts${path}`;
  let response;
  try {
    response = await fetch(url, options);
  } catch (networkErr) {
    const err = new Error(
      `Unable to connect to ${API_BASE_URL} for custom design prompts.`
    );
    err.isNetworkError = true;
    err.cause = networkErr;
    throw err;
  }

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return await response.json();
  }
  return await response.text();
}

/**
 * Retrieves saved Custom Design Quick Visual Presets from PostgreSQL.
 * GET /api/custom-design-prompts
 */
export async function fetchCustomDesignPrompts() {
  const data = await requestCustomDesignPrompts('', {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  return Array.isArray(data) ? data : [];
}

/**
 * Retrieves a single Custom Design Prompt by ID.
 * GET /api/custom-design-prompts/{id}
 */
export async function fetchCustomDesignPromptById(id) {
  return await requestCustomDesignPrompts(`/${id}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
}

/**
 * Creates a new Custom Design Prompt.
 * POST /api/custom-design-prompts
 */
export async function createCustomDesignPrompt({ name, designPrompt }) {
  return await requestCustomDesignPrompts('', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: name.trim(),
      designPrompt: designPrompt.trim(),
    }),
  });
}

/**
 * Updates an existing Custom Design Prompt by ID.
 * PUT /api/custom-design-prompts/{id}
 */
export async function updateCustomDesignPrompt(id, { name, designPrompt }) {
  return await requestCustomDesignPrompts(`/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: name.trim(),
      designPrompt: designPrompt.trim(),
    }),
  });
}

/**
 * Deletes a Custom Design Prompt by ID.
 * DELETE /api/custom-design-prompts/{id}
 */
export async function deleteCustomDesignPrompt(id) {
  return await requestCustomDesignPrompts(`/${id}`, {
    method: 'DELETE',
  });
}

/**
 * Returns the preview image URL for a saved reference template.
 * GET /api/reference-images/{id}/image
 */
export function getReferenceImageUrl(id) {
  return `${API_BASE_URL}/api/reference-images/${id}/image`;
}

/**
 * Deletes a saved reference template by ID.
 * DELETE /api/reference-images/{id}
 */
export async function deleteReferenceImage(id) {
  const response = await fetch(`${API_BASE_URL}/api/reference-images/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(await extractApiError(response));
  }

  return await response.text();
}

/**
 * Matches the newest generated record corresponding to the prompt.
 */
function findMatchingRecord(historyList, contentPrompt, platform) {
  if (!Array.isArray(historyList) || historyList.length === 0) return null;

  const sorted = [...historyList].sort((a, b) => (b.id || 0) - (a.id || 0));

  const exactMatch = sorted.find(
    (item) =>
      item.contentPrompt?.trim() === contentPrompt.trim() &&
      (!item.platform || item.platform === platform)
  );

  return exactMatch || sorted[0];
}