import { useState, useEffect, useCallback } from 'react';
import { createSession } from '../services/api';

export interface UseSessionResult {
  sessionId: string | null;
  isLoading: boolean;
  error: Error | null;
  initializeSession: (apiKey: string) => Promise<void>;
}

export function useSession(): UseSessionResult {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const initializeSession = useCallback(async (apiKey: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await createSession(apiKey);
      setSessionId(response.sessionId);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to create session');
      setError(error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    sessionId,
    isLoading,
    error,
    initializeSession,
  };
}
