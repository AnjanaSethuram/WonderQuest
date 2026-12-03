import React from 'react';
import { Square, Volume2 } from 'lucide-react';
import { useSpeech } from '../context/SpeechContext';

interface ReadAloudButtonProps {
  speechId: string;
  text: string;
  size?: 'sm' | 'md';
  className?: string;
}

export const ReadAloudButton: React.FC<ReadAloudButtonProps> = ({
  speechId,
  text,
  size = 'sm',
  className = '',
}) => {
  const { activeId, isSupported, speak } = useSpeech();

  if (!isSupported) return null;

  const isPlaying = activeId === speechId;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speak(speechId, text);
      }}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Stop reading aloud' : 'Listen read aloud'}
      className={`no-print inline-flex items-center gap-1.5 rounded-xl border font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
        size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
      } ${
        isPlaying
          ? 'border-indigo-600 bg-indigo-600 text-white ring-2 ring-indigo-300 animate-pulse'
          : 'border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100 hover:border-indigo-300'
      } ${className}`}
    >
      {isPlaying ? (
        <>
          <Square className="h-3.5 w-3.5 fill-current" />
          <span>Stop</span>
        </>
      ) : (
        <>
          <Volume2 className="h-3.5 w-3.5" />
          <span>Listen</span>
        </>
      )}
    </button>
  );
};
