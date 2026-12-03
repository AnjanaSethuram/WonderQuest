import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ActiveAge, BadgeDefinition, ProgressState, SubjectId, TopicId } from '../types/curriculum';
import { playSoundEffect } from '../utils/soundAndConfetti';

const STORAGE_KEY = 'wonderquest_academy_progress_v1';

const DEFAULT_STATE: ProgressState = {
  studentName: 'Young Explorer',
  selectedAge: 6,
  completedLessons: {},
  quizStars: {},
  gamesWon: {},
  soundEnabled: true,
};

export const BADGE_CATALOG: BadgeDefinition[] = [
  {
    id: 'first-step',
    title: 'First Explorer',
    description: 'Complete your very first lesson or quiz.',
    iconName: 'star',
    accentClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    id: 'word-wizard',
    title: 'Word Wizard',
    description: 'Complete all 4 English topics for an age group.',
    iconName: 'book',
    accentClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 'math-rocketeer',
    title: 'Math Rocketeer',
    description: 'Earn stars in at least 5 Mathematics topics.',
    iconName: 'rocket',
    accentClass: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  {
    id: 'science-voyager',
    title: 'Science Voyager',
    description: 'Complete all 5 Science topics for an age group.',
    iconName: 'planet',
    accentClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'game-champion',
    title: 'Mini-Game Champion',
    description: 'Win 6 different interactive topic mini-games.',
    iconName: 'sparkles',
    accentClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'triple-star-ace',
    title: 'Triple-Star Ace',
    description: 'Earn a perfect 3-star score on 5 different quizzes.',
    iconName: 'trophy',
    accentClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
];

const SUBJECT_TOPICS: Record<SubjectId, TopicId[]> = {
  english: ['parts-of-speech', 'sentences', 'articles', 'verbs'],
  mathematics: [
    'addition',
    'subtraction',
    'time',
    'money',
    'measurements',
    'multiplication',
    'tricky-tables',
    'division',
    'fractions',
  ],
  science: ['seasons', 'clothes', 'neighbourhood', 'solar-system', 'early-humans'],
};

interface ProgressContextValue {
  progress: ProgressState;
  celebrationKey: number;
  triggerCelebration: () => void;
  playFx: (kind: 'success' | 'error' | 'click' | 'fanfare') => void;
  setStudentName: (name: string) => void;
  setSelectedAge: (age: ActiveAge) => void;
  toggleSound: () => void;
  markLessonComplete: (age: ActiveAge, topicId: TopicId) => void;
  recordQuizResult: (age: ActiveAge, topicId: TopicId, stars: number) => void;
  recordGameWin: (age: ActiveAge, topicId: TopicId) => void;
  resetProgress: () => void;
  totalStars: number;
  totalCompletedLessons: number;
  totalGamesWon: number;
  unlockedBadgeIds: string[];
  getSubjectStats: (age: ActiveAge, subject: SubjectId) => {
    totalTopics: number;
    completedCount: number;
    starsEarned: number;
    maxStars: number;
    isComplete: boolean;
  };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function makeKey(age: ActiveAge, topicId: TopicId): string {
  return `${age}:${topicId}`;
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      return {
        studentName: parsed.studentName || DEFAULT_STATE.studentName,
        selectedAge: parsed.selectedAge === 7 || parsed.selectedAge === 8 ? parsed.selectedAge : 6,
        completedLessons: parsed.completedLessons || {},
        quizStars: parsed.quizStars || {},
        gamesWon: parsed.gamesWon || {},
        soundEnabled: parsed.soundEnabled ?? true,
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  const [celebrationKey, setCelebrationKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const triggerCelebration = useCallback(() => {
    setCelebrationKey((k) => k + 1);
  }, []);

  const playFx = useCallback(
    (kind: 'success' | 'error' | 'click' | 'fanfare') => {
      playSoundEffect(kind, progress.soundEnabled);
    },
    [progress.soundEnabled]
  );

  const setStudentName = useCallback((name: string) => {
    const clean = name.trim().slice(0, 40) || 'Young Explorer';
    setProgress((prev) => ({ ...prev, studentName: clean }));
  }, []);

  const setSelectedAge = useCallback((age: ActiveAge) => {
    setProgress((prev) => ({ ...prev, selectedAge: age }));
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const markLessonComplete = useCallback(
    (age: ActiveAge, topicId: TopicId) => {
      const key = makeKey(age, topicId);
      setProgress((prev) => ({
        ...prev,
        completedLessons: { ...prev.completedLessons, [key]: true },
      }));
      playSoundEffect('success', progress.soundEnabled);
    },
    [progress.soundEnabled]
  );

  const recordQuizResult = useCallback(
    (age: ActiveAge, topicId: TopicId, stars: number) => {
      const key = makeKey(age, topicId);
      setProgress((prev) => {
        const currentBest = prev.quizStars[key] ?? 0;
        return {
          ...prev,
          completedLessons: { ...prev.completedLessons, [key]: true },
          quizStars: { ...prev.quizStars, [key]: Math.max(currentBest, stars) },
        };
      });
      if (stars >= 2) {
        triggerCelebration();
        playSoundEffect('fanfare', progress.soundEnabled);
      } else {
        playSoundEffect('success', progress.soundEnabled);
      }
    },
    [progress.soundEnabled, triggerCelebration]
  );

  const recordGameWin = useCallback(
    (age: ActiveAge, topicId: TopicId) => {
      const key = makeKey(age, topicId);
      setProgress((prev) => ({
        ...prev,
        gamesWon: { ...prev.gamesWon, [key]: (prev.gamesWon[key] ?? 0) + 1 },
      }));
      triggerCelebration();
      playSoundEffect('fanfare', progress.soundEnabled);
    },
    [progress.soundEnabled, triggerCelebration]
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const totalStars = useMemo(
    () => Object.values(progress.quizStars).reduce((sum, s) => sum + s, 0),
    [progress.quizStars]
  );

  const totalCompletedLessons = useMemo(
    () => Object.values(progress.completedLessons).filter(Boolean).length,
    [progress.completedLessons]
  );

  const totalGamesWon = useMemo(
    () => Object.keys(progress.gamesWon).filter((k) => (progress.gamesWon[k] ?? 0) > 0).length,
    [progress.gamesWon]
  );

  const getSubjectStats = useCallback(
    (age: ActiveAge, subject: SubjectId) => {
      const topics = SUBJECT_TOPICS[subject];
      let completedCount = 0;
      let starsEarned = 0;
      for (const topicId of topics) {
        const key = makeKey(age, topicId);
        const hasLesson = Boolean(progress.completedLessons[key]);
        const hasStars = (progress.quizStars[key] ?? 0) > 0;
        const hasGame = (progress.gamesWon[key] ?? 0) > 0;
        if (hasLesson || hasStars || hasGame) {
          completedCount += 1;
        }
        starsEarned += progress.quizStars[key] ?? 0;
      }
      return {
        totalTopics: topics.length,
        completedCount,
        starsEarned,
        maxStars: topics.length * 3,
        isComplete: completedCount === topics.length,
      };
    },
    [progress.completedLessons, progress.quizStars, progress.gamesWon]
  );

  const unlockedBadgeIds = useMemo(() => {
    const ids: string[] = [];
    if (totalCompletedLessons >= 1 || totalStars >= 1) ids.push('first-step');

    const englishDone = ([6, 7, 8] as ActiveAge[]).some(
      (age) => getSubjectStats(age, 'english').isComplete
    );
    if (englishDone) ids.push('word-wizard');

    const mathTopicsWithStars = new Set(
      Object.entries(progress.quizStars)
        .filter(([key, stars]) => {
          const topicId = key.split(':')[1] as TopicId;
          return stars > 0 && SUBJECT_TOPICS.mathematics.includes(topicId);
        })
        .map(([key]) => key.split(':')[1])
    );
    if (mathTopicsWithStars.size >= 5) ids.push('math-rocketeer');

    const scienceDone = ([6, 7, 8] as ActiveAge[]).some(
      (age) => getSubjectStats(age, 'science').isComplete
    );
    if (scienceDone) ids.push('science-voyager');

    if (totalGamesWon >= 6) ids.push('game-champion');

    const threeStarCount = Object.values(progress.quizStars).filter((s) => s === 3).length;
    if (threeStarCount >= 5) ids.push('triple-star-ace');

    return ids;
  }, [totalCompletedLessons, totalStars, totalGamesWon, progress.quizStars, getSubjectStats]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      celebrationKey,
      triggerCelebration,
      playFx,
      setStudentName,
      setSelectedAge,
      toggleSound,
      markLessonComplete,
      recordQuizResult,
      recordGameWin,
      resetProgress,
      totalStars,
      totalCompletedLessons,
      totalGamesWon,
      unlockedBadgeIds,
      getSubjectStats,
    }),
    [
      progress,
      celebrationKey,
      triggerCelebration,
      playFx,
      setStudentName,
      setSelectedAge,
      toggleSound,
      markLessonComplete,
      recordQuizResult,
      recordGameWin,
      resetProgress,
      totalStars,
      totalCompletedLessons,
      totalGamesWon,
      unlockedBadgeIds,
      getSubjectStats,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
