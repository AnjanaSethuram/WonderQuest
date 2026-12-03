import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

interface SpeechContextValue {
  activeId: string | null;
  isSupported: boolean;
  speak: (id: string, text: string) => void;
  stop: () => void;
}

const SpeechContext = createContext<SpeechContextValue | null>(null);

export const SpeechProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stop = useCallback(() => {
    if (isSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech errors
      }
    }
    setActiveId(null);
  }, [isSupported]);

  const speak = useCallback(
    (id: string, text: string) => {
      if (!isSupported) return;
      if (activeId === id) {
        stop();
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.92;
        utterance.pitch = 1.05;
        utterance.lang = 'en-US';

        utterance.onend = () => {
          setActiveId((curr) => (curr === id ? null : curr));
        };
        utterance.onerror = () => {
          setActiveId((curr) => (curr === id ? null : curr));
        };

        setActiveId(id);
        window.speechSynthesis.speak(utterance);
      } catch {
        setActiveId(null);
      }
    },
    [activeId, isSupported, stop]
  );

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) stop();
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      stop();
    };
  }, [stop]);

  const value = useMemo(
    () => ({ activeId, isSupported, speak, stop }),
    [activeId, isSupported, speak, stop]
  );

  return <SpeechContext.Provider value={value}>{children}</SpeechContext.Provider>;
};

export function useSpeech(): SpeechContextValue {
  const ctx = useContext(SpeechContext);
  if (!ctx) throw new Error('useSpeech must be used inside SpeechProvider');
  return ctx;
}
