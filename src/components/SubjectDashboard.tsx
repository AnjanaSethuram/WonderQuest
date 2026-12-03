import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Star,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { ACTIVE_AGE_META, SUBJECT_META } from '../data/curriculumIndex';
import type { ActiveAge, SubjectId, TopicDefinition } from '../types/curriculum';

interface SubjectDashboardProps {
  age: ActiveAge;
  subject: SubjectId;
  onChangeAge: (age: ActiveAge) => void;
  onChangeSubject: (subject: SubjectId) => void;
  onOpenTopic: (topic: TopicDefinition) => void;
  onOpenCertificate: (subject: SubjectId) => void;
  onGoHome: () => void;
}

export const SubjectDashboard: React.FC<SubjectDashboardProps> = ({
  age,
  subject,
  onChangeAge,
  onChangeSubject,
  onOpenTopic,
  onOpenCertificate,
  onGoHome,
}) => {
  const { progress, getSubjectStats, playFx } = useProgress();
  const [bannerImgError, setBannerImgError] = useState(false);

  const subjectMeta = SUBJECT_META[subject];
  const ageMeta = ACTIVE_AGE_META[age];
  const stats = getSubjectStats(age, subject);
  const pct = Math.round((stats.completedCount / stats.totalTopics) * 100);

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
        className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
      >
        {(['english', 'mathematics', 'science'] as SubjectId[]).map((sid) => {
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
          <div className="lg:col-span-8 space-y-4">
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
                  {stats.starsEarned} / {stats.maxStars} Quiz Stars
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
                disabled={!stats.isComplete}
                onClick={() => onOpenCertificate(subject)}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                  stats.isComplete
                    ? 'bg-amber-500 text-white hover:bg-amber-600 cursor-pointer'
                    : 'bg-slate-100 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Award className="h-4 w-4" />
                {stats.isComplete
                  ? 'Claim Star Achiever Certificate'
                  : `Complete all ${stats.totalTopics} topics to unlock Certificate`}
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              {!bannerImgError ? (
                <img
                  src={subjectMeta.bannerImg}
                  alt={`${subjectMeta.name} illustrated banner`}
                  referrerPolicy="no-referrer"
                  onError={() => setBannerImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-4 text-center">
                  <BookOpen className="h-10 w-10 text-indigo-600" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Topics Grid */}
      <section aria-label={`${subjectMeta.name} Topics`}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {subjectMeta.topics.map((topic) => {
            const key = `${age}:${topic.id}`;
            const lessonDone = Boolean(progress.completedLessons[key]);
            const stars = progress.quizStars[key] ?? 0;
            const gamesWon = progress.gamesWon[key] ?? 0;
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
