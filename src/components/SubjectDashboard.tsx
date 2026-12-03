import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Sparkles,
  Star,
} from 'lucide-react';
import { MASCOT_CATALOG, useProgress } from '../context/ProgressContext';
import { ACTIVE_AGE_META, SUBJECT_META } from '../data/curriculumIndex';
import type { ActiveAge, SubjectId, TopicDefinition } from '../types/curriculum';
import { MascotAvatar } from './MascotAvatar';

interface SubjectDashboardProps {
  age: ActiveAge;
  subject: SubjectId;
  onChangeAge: (age: ActiveAge) => void;
  onChangeSubject: (subject: SubjectId) => void;
  onOpenTopic: (topic: TopicDefinition) => void;
  onOpenCertificate: (subject?: SubjectId) => void;
  onOpenCustomizeBuddy: () => void;
  onGoHome: () => void;
}

export const SubjectDashboard: React.FC<SubjectDashboardProps> = ({
  age,
  subject,
  onChangeAge,
  onChangeSubject,
  onOpenTopic,
  onOpenCertificate,
  onOpenCustomizeBuddy,
  onGoHome,
}) => {
  const {
    progress,
    availableStars,
    projectorMode,
    getSubjectStats,
    playFx,
  } = useProgress();
  const [bannerImgError, setBannerImgError] = useState(false);

  const subjectMeta = SUBJECT_META[subject];
  const ageMeta = ACTIVE_AGE_META[age];
  const stats = getSubjectStats(age, subject);
  const pct = Math.round((stats.completedCount / stats.totalTopics) * 100);
  const mascot =
    MASCOT_CATALOG.find((m) => m.id === progress.selectedMascot) ?? MASCOT_CATALOG[0];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Top Row: Back + Age Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          All Age Groups
        </button>

        <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 p-1">
          {([6, 7, 8] as ActiveAge[]).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => {
                playFx('click');
                onChangeAge(a);
              }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                age === a
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Age {a}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Tabs */}
      <div
        role="tablist"
        aria-label="Subject tabs"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
      >
        {(['english', 'mathematics', 'science', 'brain-gym'] as SubjectId[]).map((sid) => {
          const meta = SUBJECT_META[sid];
          const sStats = getSubjectStats(age, sid);
          const isActive = subject === sid;
          return (
            <button
              key={sid}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                playFx('click');
                setBannerImgError(false);
                onChangeSubject(sid);
              }}
              className={`flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-1 sm:gap-2 rounded-xl px-3 sm:px-5 py-3 text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? meta.activeTabClass : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>{meta.name}</span>
              <span
                className={`text-xs font-mono tabular-nums ${
                  isActive ? 'text-white/90' : 'text-slate-500'
                }`}
              >
                {sStats.completedCount}/{sStats.totalTopics}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subject Overview Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className={!projectorMode ? 'lg:col-span-8 space-y-4' : 'lg:col-span-12 space-y-4'}>
            <div className="text-xs font-bold text-slate-500">
              Age {age} ({ageMeta.gradeLabel}) · {subjectMeta.name} Curriculum
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {subjectMeta.name} Studio
            </h1>
            <p className="text-base text-slate-600 max-w-2xl">
              {subjectMeta.tagline}
            </p>

            {/* Subject Progress Bar */}
            <div className="max-w-lg space-y-2 pt-1">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 tabular-nums">
                <span>
                  {stats.completedCount} of {stats.totalTopics} Topics Completed ({pct}%)
                </span>
                <span>
                  {stats.starsEarned} / {stats.maxStars} Stars
                </span>
              </div>
              <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  style={{ width: `${pct}%` }}
                  className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  playFx('click');
                  onOpenCertificate(stats.isComplete ? subject : undefined);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  stats.isComplete
                    ? 'bg-amber-500 text-white hover:bg-amber-600'
                    : 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                }`}
              >
                <Award className="h-4 w-4" />
                {stats.isComplete ? 'Print Subject Certificate' : 'Print Certificate'}
              </button>

              {!projectorMode && (
                <button
                  type="button"
                  onClick={() => {
                    playFx('click');
                    onOpenCustomizeBuddy();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MascotAvatar
                    mascotId={progress.selectedMascot}
                    equippedAccessories={progress.equippedAccessories}
                    size="sm"
                  />
                  <span>
                    {mascot.name} · {availableStars}★
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                  <span>Customize Buddy</span>
                </button>
              )}
            </div>
          </div>

          {!projectorMode && (
            <div className="lg:col-span-4">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                {subjectMeta.bannerImg && !bannerImgError ? (
                  <img
                    src={subjectMeta.bannerImg}
                    alt={`${subjectMeta.name} illustrated banner`}
                    referrerPolicy="no-referrer"
                    onError={() => setBannerImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : subject === 'brain-gym' ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-100 via-indigo-50 to-amber-50 p-4 text-center">
                    <svg viewBox="0 0 240 160" className="h-full w-full max-h-40">
                      <rect x="16" y="18" width="64" height="56" rx="12" fill="#6366f1" />
                      <rect x="26" y="30" width="44" height="22" rx="6" fill="#ecfeff" />
                      <circle cx="39" cy="41" r="4" fill="#0f172a" />
                      <circle cx="57" cy="41" r="4" fill="#0f172a" />
                      <rect x="96" y="18" width="128" height="24" rx="8" fill="#0ea5e9" />
                      <text x="160" y="34" textAnchor="middle" className="fill-white text-[11px] font-bold">
                        Move Forward ⬆️
                      </text>
                      <rect x="96" y="50" width="128" height="24" rx="8" fill="#10b981" />
                      <text x="160" y="66" textAnchor="middle" className="fill-white text-[11px] font-bold">
                        Repeat 4x 🔁
                      </text>
                      <rect x="24" y="92" width="52" height="52" rx="8" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                      <text x="50" y="124" textAnchor="middle" className="fill-indigo-700 text-[18px] font-extrabold">
                        1 · 4
                      </text>
                      <rect x="92" y="92" width="52" height="52" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
                      <text x="118" y="125" textAnchor="middle" className="text-[22px]">
                        🧩
                      </text>
                      <rect x="160" y="92" width="52" height="52" rx="8" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.5" />
                      <text x="186" y="125" textAnchor="middle" className="text-[22px]">
                        🚀
                      </text>
                    </svg>
                  </div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-4 text-center">
                    <BookOpen className="h-10 w-10 text-indigo-600" />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Topics Grid */}
      <section aria-label={`${subjectMeta.name} Topics`}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {subjectMeta.topics.map((topic) => {
            const key = `${age}:${topic.id}`;
            const lessonDone = Boolean(progress.completedLessons[key]);
            const quizStars = progress.quizStars[key] ?? 0;
            const gamesWon = progress.gamesWon[key] ?? 0;
            const stars =
              subject === 'brain-gym'
                ? Math.min(3, Math.max(quizStars, gamesWon))
                : quizStars;
            const variant = topic.variants[age];

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  playFx('click');
                  onOpenTopic(topic);
                }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-300 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                    <span>
                      0{topic.order}. {subjectMeta.name}
                    </span>
                    {lessonDone || stars > 0 || gamesWon > 0 ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Started
                      </span>
                    ) : (
                      <span>Not started</span>
                    )}
                  </div>

                  <h2 className="mt-2 text-xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {topic.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {variant.levelSummary}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700">
                    <Gamepad2 className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">Game: {topic.gameTitle}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1" aria-label={`${stars} of 3 stars`}>
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`h-4 w-4 ${
                            s <= stars
                              ? 'fill-amber-400 text-amber-500'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 group-hover:text-indigo-700">
                      Open Topic
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
