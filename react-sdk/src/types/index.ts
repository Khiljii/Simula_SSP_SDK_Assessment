export interface SimulaConfig {
  apiKey: string;
}

export interface AdResponse {
  html: string;
  aid: string;
}

export interface FetchAdParams {
  sessionId: string;
  slot: string;
  position: number;
}

export interface SessionResponse {
  sessionId: string;
}

export interface CacheEntry {
  html: string;
  aid: string;
  timestamp: number;
}

export interface NativeBannerProps {
  slot: string;
  position: number;
  width?: string | number;
  onError?: (error: Error) => void;
  onImpression?: () => void;
}

export interface ImpressionTrackerOptions {
  threshold: number;
  duration: number;
  onImpression: () => void;
}
