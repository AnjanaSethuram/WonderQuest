import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

interface TopNavProps {
  currentView: 'landing' | 'dashboard' | 'topic';
  onGoHome: () => void;
  onGoSubjects: () => void;
  onOpenBadges: () => void;
  onOpenCertificateCenter: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentView,
  onGoHome,
  onGoSubjects,
  onOpenBadges,
  onOpenCertificateCenter,
}) => {
  const { progress, toggleSound, totalStars } = useProgress();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
        {/* Zone 1: Single-element Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
        >
          WonderQuest Academy
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <button
            type="button"
            onClick={onGoHome}
            className={`hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
              currentView === 'landing' ? 'text-indigo-700 font-bold' : ''
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={onGoSubjects}
            className={`hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
              currentView !== 'landing' ? 'text-indigo-700 font-bold' : ''
            }`}
          >
            Subjects
          </button>
          <button
            type="button"
            onClick={onOpenBadges}
            className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            Badges ({totalStars}★)
          </button>
          <button
            type="button"
            onClick={onOpenCertificateCenter}
            className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Certificates
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {progress.soundEnabled ? (
              <>
                <Volume2 className="h-3.5 w-3.5" />
                <span>Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span>Sound Off</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile compact nav row (keeps total sticky height compact) */}
      <div className="flex md:hidden items-center justify-around border-t border-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
        <button type="button" onClick={onGoHome} className="whitespace-nowrap shrink-0 cursor-pointer">
          Home
        </button>
        <button type="button" onClick={onGoSubjects} className="whitespace-nowrap shrink-0 cursor-pointer">
          Subjects
        </button>
        <button type="button" onClick={onOpenBadges} className="whitespace-nowrap shrink-0 cursor-pointer">
          Badges
        </button>
        <button type="button" onClick={onOpenCertificateCenter} className="whitespace-nowrap shrink-0 cursor-pointer">
          Certificates
        </button>
      </div>
    </header>
  );
};
