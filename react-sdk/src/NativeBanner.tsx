import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useSimulaContext } from './SimulaProvider';
import { NativeBannerProps } from './types';
import { fetchAd, trackImpression } from './services/api';
import { useAdCache } from './hooks/useAdCache';
import { ImpressionTracker } from './services/impressionTracker';

const MIN_WIDTH = 130;

export function NativeBanner({
  slot,
  position,
  width = '100%',
  onError,
  onImpression,
}: NativeBannerProps) {
  const { sessionId, isSessionReady } = useSimulaContext();
  const { get, set, has } = useAdCache();

  const [isLoading, setIsLoading] = useState(true);
  const [html, setHtml] = useState<string | null>(null);
  const [aid, setAid] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const impressionTrackerRef = useRef<ImpressionTracker | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Calculate width
  const calculatedWidth = useCallback(() => {
    const containerWidth = containerRef.current?.parentElement?.clientWidth || 0;
    let finalWidth: string | number;

    if (typeof width === 'number') {
      finalWidth = width;
    } else if (typeof width === 'string') {
      if (width.endsWith('%')) {
        const percentage = parseFloat(width);
        finalWidth = (percentage / 100) * containerWidth;
      } else {
        finalWidth = width;
      }
    } else {
      finalWidth = '100%';
    }

    // Enforce minimum width
    const numericWidth = typeof finalWidth === 'number' ? finalWidth : parseFloat(finalWidth);
    if (!isNaN(numericWidth) && numericWidth < MIN_WIDTH) {
      return MIN_WIDTH;
    }

    return finalWidth;
  }, [width]);

  // Load ad function
  const loadAd = useCallback(async () => {
    if (!isSessionReady || !sessionId) {
      return;
    }

    // Check cache first
    if (has(slot, position)) {
      const cached = get(slot, position);
      if (cached) {
        setHtml(cached.html);
        setAid(cached.aid);
        setIsLoading(false);
        return;
      }
    }

    // Fetch from API
    setIsLoading(true);
    setHasError(false);

    try {
      abortControllerRef.current = new AbortController();

      const response = await fetchAd({
        sessionId,
        slot,
        position,
      });

      // Cache the response
      set(slot, position, {
        html: response.html,
        aid: response.aid,
      });

      setHtml(response.html);
      setAid(response.aid);
      setIsLoading(false);
      setIsVisible(true);
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Failed to fetch ad');
      setHasError(true);
      setIsLoading(false);
      if (onError) {
        onError(err);
      }
    }
  }, [isSessionReady, sessionId, slot, position, has, get, set, onError]);

  // Setup impression tracking
  useEffect(() => {
    if (!containerRef.current || !aid || hasError) {
      return;
    }

    // Create impression tracker
    impressionTrackerRef.current = new ImpressionTracker({
      threshold: 50, // 50% visibility
      duration: 1000, // 1 second
      onImpression: () => {
        if (aid) {
          trackImpression(aid);
          if (onImpression) {
            onImpression();
          }
        }
      },
    });

    // Start tracking
    impressionTrackerRef.current.start(containerRef.current);

    // Cleanup
    return () => {
      if (impressionTrackerRef.current) {
        impressionTrackerRef.current.stop();
      }
    };
  }, [aid, hasError, onImpression]);

  // Load ad on mount
  useEffect(() => {
    loadAd();

    // Cleanup on unmount
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [loadAd]);

  // Don't render if session is not ready
  if (!isSessionReady) {
    return null;
  }

  // Collapse on error
  if (hasError) {
    return <div style={{ height: 0, overflow: 'hidden' }} />;
  }

  const finalWidth = calculatedWidth();

  return (
    <div
      ref={containerRef}
      style={{
        width: typeof finalWidth === 'number' ? `${finalWidth}px` : finalWidth,
        minWidth: MIN_WIDTH,
        minHeight: isLoading ? 250 : 'auto',
        display: 'block',
        position: 'relative',
      }}
    >
      {isLoading && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1,
          }}
        >
          <div
            style={{
              border: '4px solid #f3f3f3',
              borderTop: '4px solid #3498db',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              animation: 'spin 1s linear infinite',
            }}
          />
        </div>
      )}

      {!isLoading && html && (
        <div
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.3s ease-in',
          }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )}

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
