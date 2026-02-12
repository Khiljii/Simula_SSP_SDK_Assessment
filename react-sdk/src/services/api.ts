import {
  SessionResponse,
  FetchAdParams,
  AdResponse,
  CacheEntry
} from '../types';

const API_BASE_URL = 'https://simula-api-701226639755.us-central1.run.app';

/**
 * Creates a new session with the API
 */
export async function createSession(apiKey: string): Promise<SessionResponse> {
  const response = await fetch(`${API_BASE_URL}/session/create`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({}),
  });

  if (!response.ok) {
    throw new Error(`Session creation failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetches an ad for the given slot and position
 */
export async function fetchAd(params: FetchAdParams): Promise<AdResponse> {
  const response = await fetch(`${API_BASE_URL}/render_ad/ssp/native`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      session_id: params.sessionId,
      slot: params.slot,
      position: params.position,
    }),
  });

  if (!response.ok) {
    throw new Error(`Ad fetch failed: ${response.status} ${response.statusText}`);
  }

  // Extract aid from response headers
  const aid = response.headers.get('aid');
  if (!aid) {
    throw new Error('Ad ID (aid) not found in response headers');
  }

  // Get HTML content from response body
  const html = await response.text();

  return { html, aid };
}

/**
 * Tracks an impression for the given ad ID
 */
export async function trackImpression(adId: string): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/track/engagement/impression/${adId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });
  } catch (error) {
    // Silently fail for impression tracking
    console.error('Impression tracking failed:', error);
  }
}
