import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useSession } from './hooks/useSession';
import { SimulaConfig } from './types';

interface SimulaContextValue {
  sessionId: string | null;
  isSessionReady: boolean;
  error: Error | null;
}

const SimulaContext = createContext<SimulaContextValue | undefined>(undefined);

interface SimulaProviderProps {
  config: SimulaConfig;
  children: ReactNode;
}

export function SimulaProvider({ config, children }: SimulaProviderProps) {
  const { sessionId, isLoading, error, initializeSession } = useSession();
  const [hasInitialized, setHasInitialized] = useState(false);

  useEffect(() => {
    if (!hasInitialized && config.apiKey) {
      initializeSession(config.apiKey)
        .then(() => setHasInitialized(true))
        .catch((err) => {
          console.error('Failed to initialize Simula SDK:', err);
          setHasInitialized(true);
        });
    }
  }, [hasInitialized, config.apiKey, initializeSession]);

  const value: SimulaContextValue = {
    sessionId,
    isSessionReady: !isLoading && !!sessionId && !error,
    error,
  };

  return <SimulaContext.Provider value={value}>{children}</SimulaContext.Provider>;
}

export function useSimulaContext(): SimulaContextValue {
  const context = useContext(SimulaContext);
  if (!context) {
    throw new Error('useSimulaContext must be used within a SimulaProvider');
  }
  return context;
}
