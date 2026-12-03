import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AccessoryId,
  ActiveAge,
  BadgeDefinition,
  MascotAccessory,
  MascotId,
  ProgressState,
  SubjectId,
  TopicId,
} from '../types/curriculum';
import { playSoundEffect } from '../utils/soundAndConfetti';

const STORAGE_KEY = 'wonderquest_academy_progress_v1';

export const MASCOT_CATALOG: { id: MascotId; name: string; tagline: string; bgClass: string }[] = [
  { id: 'astro-owl', name: 'Astro Owl', tagline: 'Wise bookworm & star gazer', bgClass: 'bg-indigo-100' },
  { id: 'robo-pup', name: 'Robo-Pup', tagline: 'Bouncy math & gadget pal', bgClass: 'bg-sky-100' },
  { id: 'rocket-dino', name: 'Rocket Dino', tagline: 'Curious fossil & planet scout', bgClass: 'bg-emerald-100' },
  { id: 'space-fox', name: 'Space Fox', tagline: 'Clever word & puzzle explorer', bgClass: 'bg-amber-100' },
];

export const ACCESSORY_CATALOG: MascotAccessory[] = [
  { id: 'star-badge', name: 'Star Badge', description: 'A shiny golden explorer pin.', starCost: 1, slot: 'badge' },
  { id: 'cool-shades', name: 'Cool Sunglasses', description: 'Sleek dark shades for bright explorers.', starCost: 2, slot: 'eyes' },
  { id: 'wizard-hat', name: 'Wizard Hat', description: 'A starry cobalt hat for word wizards.', starCost: 3, slot: 'head' },
  { id: 'space-helmet', name: 'Space Helmet', description: 'Clear dome visor for planet missions.', starCost: 5, slot: 'head' },
  { id: 'gold-cape', name: 'Gold Cape', description: 'A heroic shimmering cape of mastery.', starCost: 7, slot: 'body' },
  { id: 'royal-crown', name: 'Crown', description: 'The gleaming crown of WonderQuest.', starCost: 10, slot: 'head' },
];

const DEFAULT_STATE: ProgressState = {
  studentName: 'Young Explorer',
  selectedAge: 6,
  completedLessons: {},
  quizStars: {},
  gamesWon: {},
  brainGymStars: 0,
  brainGymSolved: {},
  soundEnabled: true,
  selectedMascot: 'astro-owl',
  unlockedAccessories: [],
  equippedAccessories: [],
  spentStars: 0,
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
  {
    id: 'code-cadet',
    title: 'Code & Logic Cadet',
    description: 'Earn your first star in Brain Gym & Coding challenges.',
    iconName: 'rocket',
    accentClass: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    id: 'puzzle-master',
    title: 'Brain Gym Master',
    description: 'Complete all 3 Brain Gym & Coding modules for an age group.',
    iconName: 'trophy',
    accentClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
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
  'brain-gym': ['visual-coding', 'kid-sudoku', 'image-puzzles'],
};

interface ProgressContextValue {
  progress: ProgressState;
  celebrationKey: number;
  projectorMode: boolean;
  toggleProjectorMode: () => void;
  exitProjectorMode: () => void;
  triggerCelebration: () => void;
  playFx: (kind: 'success' | 'error' | 'click' | 'fanfare') => void;
  setStudentName: (name: string) => void;
  setSelectedAge: (age: ActiveAge) => void;
  toggleSound: () => void;
  selectMascot: (mascotId: MascotId) => void;
  unlockAccessory: (accessoryId: AccessoryId) => boolean;
  toggleEquipAccessory: (accessoryId: AccessoryId) => void;
  markLessonComplete: (age: ActiveAge, topicId: TopicId) => void;
  recordQuizResult: (age: ActiveAge, topicId: TopicId, stars: number) => void;
  recordGameWin: (age: ActiveAge, topicId: TopicId) => void;
  recordBrainGymWin: (
    age: ActiveAge,
    topicId: TopicId,
    challengeId: string,
    starsToAward?: number
  ) => void;
  resetProgress: () => void;
  totalStars: number;
  availableStars: number;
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
      const validMascot = MASCOT_CATALOG.some((m) => m.id === parsed.selectedMascot)
        ? (parsed.selectedMascot as MascotId)
        : DEFAULT_STATE.selectedMascot;
      return {
        studentName: parsed.studentName || DEFAULT_STATE.studentName,
        selectedAge: parsed.selectedAge === 7 || parsed.selectedAge === 8 ? parsed.selectedAge : 6,
        completedLessons: parsed.completedLessons || {},
        quizStars: parsed.quizStars || {},
        gamesWon: parsed.gamesWon || {},
        brainGymStars: typeof parsed.brainGymStars === 'number' ? Math.max(0, parsed.brainGymStars) : 0,
        brainGymSolved: parsed.brainGymSolved || {},
        soundEnabled: parsed.soundEnabled ?? true,
        selectedMascot: validMascot,
        unlockedAccessories: Array.isArray(parsed.unlockedAccessories) ? parsed.unlockedAccessories : [],
        equippedAccessories: Array.isArray(parsed.equippedAccessories) ? parsed.equippedAccessories : [],
        spentStars: typeof parsed.spentStars === 'number' ? Math.max(0, parsed.spentStars) : 0,
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  const [celebrationKey, setCelebrationKey] = useState(0);
  const [projectorMode, setProjectorMode] = useState(false);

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

  const selectMascot = useCallback((mascotId: MascotId) => {
    setProgress((prev) => ({ ...prev, selectedMascot: mascotId }));
  }, []);

  const totalStars = useMemo(
    () =>
      Object.values(progress.quizStars).reduce((sum, s) => sum + s, 0) +
      (progress.brainGymStars ?? 0),
    [progress.quizStars, progress.brainGymStars]
  );

  const availableStars = useMemo(
    () => Math.max(0, totalStars - progress.spentStars),
    [totalStars, progress.spentStars]
  );

  const unlockAccessory = useCallback(
    (accessoryId: AccessoryId) => {
      const item = ACCESSORY_CATALOG.find((a) => a.id === accessoryId);
      if (!item) return false;
      if (progress.unlockedAccessories.includes(accessoryId)) return true;
      if (availableStars < item.starCost) return false;

      setProgress((prev) => ({
        ...prev,
        spentStars: prev.spentStars + item.starCost,
        unlockedAccessories: [...prev.unlockedAccessories, accessoryId],
        equippedAccessories: [
          ...prev.equippedAccessories.filter((eqId) => {
            const eqItem = ACCESSORY_CATALOG.find((a) => a.id === eqId);
            return eqItem ? eqItem.slot !== item.slot : true;
          }),
          accessoryId,
        ],
      }));
      triggerCelebration();
      playSoundEffect('fanfare', progress.soundEnabled);
      return true;
    },
    [availableStars, progress.soundEnabled, progress.unlockedAccessories, triggerCelebration]
  );

  const toggleEquipAccessory = useCallback((accessoryId: AccessoryId) => {
    const item = ACCESSORY_CATALOG.find((a) => a.id === accessoryId);
    if (!item) return;
    setProgress((prev) => {
      if (!prev.unlockedAccessories.includes(accessoryId)) return prev;
      const already = prev.equippedAccessories.includes(accessoryId);
      if (already) {
        return {
          ...prev,
          equippedAccessories: prev.equippedAccessories.filter((id) => id !== accessoryId),
        };
      }
      return {
        ...prev,
        equippedAccessories: [
          ...prev.equippedAccessories.filter((eqId) => {
            const eqItem = ACCESSORY_CATALOG.find((a) => a.id === eqId);
            return eqItem ? eqItem.slot !== item.slot : true;
          }),
          accessoryId,
        ],
      };
    });
  }, []);

  const toggleProjectorMode = useCallback(() => {
    setProjectorMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
      return next;
    });
  }, []);

  const exitProjectorMode = useCallback(() => {
    setProjectorMode(false);
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setProjectorMode(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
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

  const recordBrainGymWin = useCallback(
    (age: ActiveAge, topicId: TopicId, challengeId: string, starsToAward = 1) => {
      const key = makeKey(age, topicId);
      const solvedKey = `${key}:${challengeId}`;
      setProgress((prev) => ({
        ...prev,
        completedLessons: { ...prev.completedLessons, [key]: true },
        gamesWon: { ...prev.gamesWon, [key]: (prev.gamesWon[key] ?? 0) + 1 },
        brainGymStars: (prev.brainGymStars ?? 0) + Math.max(1, starsToAward),
        brainGymSolved: { ...prev.brainGymSolved, [solvedKey]: true },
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
        const quizS = progress.quizStars[key] ?? 0;
        const gameW = progress.gamesWon[key] ?? 0;
        const hasStars = quizS > 0;
        const hasGame = gameW > 0;
        if (hasLesson || hasStars || hasGame) {
          completedCount += 1;
        }
        starsEarned +=
          subject === 'brain-gym' ? Math.min(3, Math.max(quizS, gameW)) : quizS;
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

    if ((progress.brainGymStars ?? 0) >= 1) ids.push('code-cadet');

    const brainGymDone = ([6, 7, 8] as ActiveAge[]).some(
      (age) => getSubjectStats(age, 'brain-gym').isComplete
    );
    if (brainGymDone) ids.push('puzzle-master');

    return ids;
  }, [
    totalCompletedLessons,
    totalStars,
    totalGamesWon,
    progress.quizStars,
    progress.brainGymStars,
    getSubjectStats,
  ]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      celebrationKey,
      projectorMode,
      toggleProjectorMode,
      exitProjectorMode,
      triggerCelebration,
      playFx,
      setStudentName,
      setSelectedAge,
      toggleSound,
      selectMascot,
      unlockAccessory,
      toggleEquipAccessory,
      markLessonComplete,
      recordQuizResult,
      recordGameWin,
      recordBrainGymWin,
      resetProgress,
      totalStars,
      availableStars,
      totalCompletedLessons,
      totalGamesWon,
      unlockedBadgeIds,
      getSubjectStats,
    }),
    [
      progress,
      celebrationKey,
      projectorMode,
      toggleProjectorMode,
      exitProjectorMode,
      triggerCelebration,
      playFx,
      setStudentName,
      setSelectedAge,
      toggleSound,
      selectMascot,
      unlockAccessory,
      toggleEquipAccessory,
      markLessonComplete,
      recordQuizResult,
      recordGameWin,
      recordBrainGymWin,
      resetProgress,
      totalStars,
      availableStars,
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
