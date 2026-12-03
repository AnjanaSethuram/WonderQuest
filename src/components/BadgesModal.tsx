import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Gamepad2,
  Lock,
  Rocket,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { BADGE_CATALOG, useProgress } from '../context/ProgressContext';
import { SUBJECT_META } from '../data/curriculumIndex';
import type { SubjectId } from '../types/curriculum';

interface BadgesModalProps {
  onClose: () => void;
  onOpenCertificate: (subject: SubjectId) => void;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({ onClose, onOpenCertificate }) => {
  const {
    progress,
    setStudentName,
    unlockedBadgeIds,
    totalStars,
    totalCompletedLessons,
    totalGamesWon,
    getSubjectStats,
    resetProgress,
  } = useProgress();

  const [nameInput, setNameInput] = useState(progress.studentName);
  const [confirmReset, setConfirmReset] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const renderBadgeIcon = (
    name: 'star' | 'book' | 'rocket' | 'planet' | 'trophy' | 'sparkles',
    unlocked: boolean
  ) => {
    const cls = unlocked ? 'h-6 w-6' : 'h-6 w-6 text-slate-400';
    switch (name) {
      case 'star':
        return <Star className={cls} />;
      case 'book':
        return <BookOpen className={cls} />;
      case 'rocket':
        return <Rocket className={cls} />;
      case 'planet':
        return <Compass className={cls} />;
      case 'trophy':
        return <Trophy className={cls} />;
      case 'sparkles':
        return <Sparkles className={cls} />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Explorer Profile and Badges"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl rounded-3xl bg-white p-6 sm:p-8 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close badges dialog"
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Explorer Progress & Badges
            </h2>
            <p className="text-sm text-slate-600 tabular-nums">
              {totalCompletedLessons} lessons completed · {totalStars} stars · {totalGamesWon} mini-games won
            </p>
          </div>
        </div>

        {/* Explorer Name Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setStudentName(nameInput);
            setSavedNotice(true);
            window.setTimeout(() => setSavedNotice(false), 2000);
          }}
          className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 flex flex-wrap items-end gap-3"
        >
          <div className="flex-1 min-w-[200px]">
            <label
              htmlFor="explorer-name-input"
              className="block text-xs font-bold text-slate-600 mb-1"
            >
              Explorer Name (appears on your Star Achiever Certificate)
            </label>
            <input
              id="explorer-name-input"
              type="text"
              maxLength={40}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-bold text-slate-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 cursor-pointer whitespace-nowrap shrink-0"
          >
            {savedNotice ? 'Saved!' : 'Save Name'}
          </button>
        </form>

        {/* Badges Grid */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BADGE_CATALOG.map((badge) => {
            const unlocked = unlockedBadgeIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`flex items-start gap-3.5 rounded-2xl border p-4 ${
                  unlocked
                    ? badge.accentClass
                    : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    unlocked ? 'bg-white/80' : 'bg-slate-200/70'
                  }`}
                >
                  {unlocked ? (
                    renderBadgeIcon(badge.iconName, true)
                  ) : (
                    <Lock className="h-5 w-5 text-slate-400" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-extrabold text-slate-900">
                      {badge.title}
                    </span>
                    <span className="text-xs font-semibold">
                      {unlocked ? '· Unlocked' : '· Locked'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subject Certificates Progress */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="text-xs font-extrabold text-slate-700 mb-3">
            Star Achiever Certificates (Age {progress.selectedAge})
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {(['english', 'mathematics', 'science', 'brain-gym'] as SubjectId[]).map((sid) => {
              const sStats = getSubjectStats(progress.selectedAge, sid);
              const meta = SUBJECT_META[sid];
              return (
                <div
                  key={sid}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3"
                >
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">{meta.name}</div>
                    <div className="text-xs text-slate-600 tabular-nums">
                      {sStats.completedCount}/{sStats.totalTopics} topics completed
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!sStats.isComplete}
                    onClick={() => onOpenCertificate(sid)}
                    className={`mt-2.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      sStats.isComplete
                        ? 'bg-amber-500 text-white hover:bg-amber-600 cursor-pointer'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {sStats.isComplete ? 'View Certificate' : 'Finish topics to unlock'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reset Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="inline-flex items-center gap-2 text-xs text-slate-500">
            <Gamepad2 className="h-4 w-4" />
            <span>Progress saves automatically in this browser.</span>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-800 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Reset Saved Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-700">Erase all stars & lessons?</span>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setNameInput('Young Explorer');
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                Yes, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
