import React, { useState } from 'react';
import { ArrowRight, Award, BookOpen, Clock, Compass, Lock, Puzzle, Sparkles, Star, X } from 'lucide-react';
import { ILLUSTRATIONS } from '../assets/illustrations';
import { MASCOT_CATALOG, useProgress } from '../context/ProgressContext';
import { ACTIVE_AGE_META, ALL_TOPICS, COMING_SOON_AGES } from '../data/curriculumIndex';
import type { ActiveAge, ComingSoonAgeInfo } from '../types/curriculum';
import { MascotAvatar } from './MascotAvatar';

interface LandingScreenProps {
  onSelectAge: (age: ActiveAge) => void;
  onOpenBrainGym: (age: ActiveAge) => void;
  onOpenCustomizeBuddy: () => void;
  onOpenCertificate: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  onSelectAge,
  onOpenBrainGym,
  onOpenCustomizeBuddy,
  onOpenCertificate,
}) => {
  const {
    progress,
    totalStars,
    availableStars,
    totalCompletedLessons,
    unlockedBadgeIds,
    projectorMode,
    playFx,
  } = useProgress();
  const [previewInfo, setPreviewInfo] = useState<ComingSoonAgeInfo | null>(null);
  const [imgError, setImgError] = useState(false);

  const activeAges: ActiveAge[] = [6, 7, 8];
  const mascot =
    MASCOT_CATALOG.find((m) => m.id === progress.selectedMascot) ?? MASCOT_CATALOG[0];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-12">
      {/* HERO BANNER */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            {!projectorMode && (
              <div className="text-xs font-bold text-indigo-700">
                English · Mathematics · Science · Brain Gym &amp; Coding · Ages 6 to 12
              </div>
            )}
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-balance leading-[1.12]">
              Playful lessons and interactive games built for curious minds
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
              Welcome back, <strong className="text-slate-900">{progress.studentName}</strong>! Pick your age group below to explore bite-sized visual lessons, practice quizzes with stars, and {ALL_TOPICS.length} interactive mini-games, coding labs, and puzzles.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  playFx('click');
                  onSelectAge(progress.selectedAge);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-bold text-white hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Continue Age {progress.selectedAge}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playFx('click');
                  onOpenBrainGym(progress.selectedAge);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-violet-300 bg-violet-50 px-5 py-3.5 text-sm font-bold text-violet-900 hover:bg-violet-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Puzzle className="h-4 w-4 text-violet-700" />
                Brain Gym & Coding 🧩
              </button>

              <button
                type="button"
                onClick={() => {
                  playFx('click');
                  onOpenCertificate();
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm font-bold text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Award className="h-4 w-4 text-amber-600" />
                Print Certificate
              </button>
            </div>

            {!projectorMode && (
              <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-600 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                  {totalStars} Stars Earned
                </span>
                <span aria-hidden="true">·</span>
                <span>{totalCompletedLessons} Lessons</span>
                <span aria-hidden="true">·</span>
                <span>{unlockedBadgeIds.length} Badges</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col items-center gap-4">
            {!projectorMode && (
              <div className="animate-float relative w-full max-w-[300px] aspect-square rounded-3xl border border-amber-200 bg-amber-50/60 p-3 shadow-sm overflow-hidden">
                {!imgError ? (
                  <img
                    src={ILLUSTRATIONS.mascotOwl}
                    alt="Professor Hoot the friendly explorer owl holding an illustrated storybook and brass compass"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full rounded-2xl object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-sky-100 p-6 text-center">
                    <Compass className="h-14 w-14 text-indigo-600" />
                    <span className="mt-3 text-lg font-extrabold text-slate-900">
                      Explorer Owl Mascot
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Interactive Mascot Buddy Widget */}
            <div className="w-full max-w-[340px] rounded-2xl border border-indigo-200 bg-indigo-50/60 p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <MascotAvatar
                  mascotId={progress.selectedMascot}
                  equippedAccessories={progress.equippedAccessories}
                  size="md"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-indigo-700">Your Companion</div>
                  <div className="text-sm font-extrabold text-slate-900 truncate">
                    {mascot.name}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 tabular-nums">
                    {availableStars} ★ ready to spend
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  playFx('click');
                  onOpenCustomizeBuddy();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-indigo-200 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-600 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Customize Buddy
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* AGE GROUP SELECTOR (Ages 6 to 12) */}
      <section aria-labelledby="age-selector-heading">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 id="age-selector-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Choose Your Age Group
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              Ages 6, 7, and 8 are ready to explore right now! Ages 9 to 12 are launching soon.
            </p>
          </div>
        </div>

        {/* Active Ages: 6, 7, 8 */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {activeAges.map((age) => {
            const meta = ACTIVE_AGE_META[age];
            const ageLessonCount = Object.keys(progress.completedLessons).filter(
              (k) => k.startsWith(`${age}:`) && progress.completedLessons[k]
            ).length;
            const ageStars = Object.entries(progress.quizStars)
              .filter(([k]) => k.startsWith(`${age}:`))
              .reduce((sum, [, s]) => sum + s, 0);

            return (
              <button
                key={age}
                type="button"
                onClick={() => {
                  playFx('click');
                  onSelectAge(age);
                }}
                className={`group flex flex-col justify-between rounded-2xl border-2 p-6 text-left transition-transform hover:-translate-y-0.5 cursor-pointer ${meta.accentClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-600">
                      {meta.gradeLabel} · Active
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                    Age {age}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {meta.focusSummary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-900/10 pt-3 text-xs font-bold text-slate-700 tabular-nums">
                  <span>{ALL_TOPICS.length} Topics Ready</span>
                  <span>
                    {ageLessonCount}/{ALL_TOPICS.length} Done · {ageStars} Stars
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Coming Soon Ages: 9, 10, 11, 12 */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMING_SOON_AGES.map((info) => (
            <button
              key={info.age}
              type="button"
              onClick={() => {
                playFx('click');
                setPreviewInfo(info);
              }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left hover:border-indigo-300 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                  <span>{info.gradeLabel}</span>
                  <span className="inline-flex items-center gap-1 text-indigo-700">
                    <Clock className="h-3.5 w-3.5" />
                    Coming Soon
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 font-display text-2xl font-extrabold text-slate-800">
                  <span>Age {info.age}</span>
                  <Lock className="h-4 w-4 text-slate-400" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {info.headline}
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-indigo-700 underline">
                Preview Upcoming Topics
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* COMING SOON PREVIEW MODAL */}
      {previewInfo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Age ${previewInfo.age} Coming Soon Preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-7 shadow-xl">
            <button
              type="button"
              onClick={() => setPreviewInfo(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 rounded-xl p-2 text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-xs font-bold text-indigo-700">
              {previewInfo.gradeLabel} · Coming Soon
            </div>
            <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
              Age {previewInfo.age} Adventure Preview
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Our curriculum team is crafting new interactive lessons and games for Age {previewInfo.age}. Here is a sneak peek at what is on the way:
            </p>

            <div className="mt-4 space-y-3">
              {previewInfo.previewTopics.map((group) => (
                <div
                  key={group.subject}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                    <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
                    <span>{group.subject}</span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-700">
                    {group.topics.join(' · ')}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setPreviewInfo(null);
                  onSelectAge(8);
                }}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 cursor-pointer"
              >
                Try Age 8 Challenges Now
              </button>
              <button
                type="button"
                onClick={() => setPreviewInfo(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
