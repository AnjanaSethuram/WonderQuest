import React, { useEffect } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import { useSpeech } from '../../context/SpeechContext';
import { ReadAloudButton } from '../ReadAloudButton';

interface GameShellProps {
  title: string;
  instructions: string;
  scoreLabel?: string;
  scoreValue?: string | number;
  roundLabel?: string;
  timerSeconds?: number | null;
  status: 'playing' | 'won' | 'lost';
  winHeadline?: string;
  winSummary?: string;
  loseSummary?: string;
  onRestart: () => void;
  children: React.ReactNode;
}

export const GameShell: React.FC<GameShellProps> = ({
  title,
  instructions,
  scoreLabel = 'Score',
  scoreValue,
  roundLabel,
  timerSeconds,
  status,
  winHeadline = 'Fantastic Job!',
  winSummary = 'You completed the challenge!',
  loseSummary = 'Time ran out! Give it another try!',
  onRestart,
  children,
}) => {
  const { stop } = useSpeech();

  useEffect(() => {
    return () => stop();
  }, [stop]);

  const handleRestartClick = () => {
    stop();
    onRestart();
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex-1 min-w-[220px]">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-xl font-bold text-slate-900">{title}</h3>
            <ReadAloudButton
              speechId={`game-${title}`}
              text={`${title}. ${instructions}`}
            />
          </div>
          <p className="mt-1 text-sm text-slate-600">{instructions}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums">
          {roundLabel && (
            <span className="text-slate-700">{roundLabel}</span>
          )}
          {scoreValue !== undefined && (
            <span className="text-indigo-700">
              {scoreLabel}: {scoreValue}
            </span>
          )}
          {typeof timerSeconds === 'number' && (
            <span
              className={
                timerSeconds <= 10 ? 'text-rose-600 font-bold' : 'text-slate-700'
              }
            >
              Time: {timerSeconds}s
            </span>
          )}
          <button
            type="button"
            onClick={handleRestartClick}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart
          </button>
        </div>
      </div>

      <div className="mt-5">
        {status === 'playing' ? (
          children
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-center">
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl ${
                status === 'won'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              <Trophy className="h-8 w-8" />
            </div>
            <h4 className="mt-4 text-2xl font-bold text-slate-900">
              {status === 'won' ? winHeadline : 'Nice Effort!'}
            </h4>
            <p className="mt-2 max-w-md text-base text-slate-600">
              {status === 'won' ? winSummary : loseSummary}
            </p>
            <button
              type="button"
              onClick={handleRestartClick}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
