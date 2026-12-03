import React from 'react';
import { Monitor, Minimize2, Volume2, VolumeX } from 'lucide-react';
import { MASCOT_CATALOG, useProgress } from '../context/ProgressContext';
import { MascotAvatar } from './MascotAvatar';

interface TopNavProps {
  currentView: 'landing' | 'dashboard' | 'topic';
  onGoHome: () => void;
  onGoSubjects: () => void;
  onOpenBadges: () => void;
  onOpenCertificateCenter: () => void;
  onOpenCustomizeBuddy: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentView,
  onGoHome,
  onGoSubjects,
  onOpenBadges,
  onOpenCertificateCenter,
  onOpenCustomizeBuddy,
}) => {
  const {
    progress,
    toggleSound,
    totalStars,
    projectorMode,
    toggleProjectorMode,
    exitProjectorMode,
  } = useProgress();

  const mascot =
    MASCOT_CATALOG.find((m) => m.id === progress.selectedMascot) ?? MASCOT_CATALOG[0];

  if (projectorMode) {
    return (
      <header className="no-print sticky top-0 z-40 border-b-2 border-slate-900 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 py-3">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onGoHome}
              className="font-display text-lg font-extrabold text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
            >
              WonderQuest Projector
            </button>
            <button
              type="button"
              onClick={onGoSubjects}
              className="text-sm font-bold text-indigo-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Subjects
            </button>
          </div>

          <button
            type="button"
            onClick={exitProjectorMode}
            className="no-projector-zoom inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Minimize2 className="h-4 w-4" />
            Exit Projector Mode
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-3">
        {/* Zone 1: Single-element Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
        >
          WonderQuest Academy
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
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
            Certificate
          </button>
        </nav>

        {/* Zone 3: Buddy Widget + Projector Mode + Sound */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCustomizeBuddy}
            title="Customize your Mascot Buddy"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MascotAvatar
              mascotId={progress.selectedMascot}
              equippedAccessories={progress.equippedAccessories}
              size="sm"
            />
            <span className="hidden sm:inline">{mascot.name}</span>
          </button>

          <button
            type="button"
            onClick={toggleProjectorMode}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Monitor className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Projector Mode</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {progress.soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden xl:inline">{progress.soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet compact nav row */}
      <div className="flex lg:hidden items-center justify-around border-t border-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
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
          Certificate
        </button>
      </div>
    </header>
  );
};
