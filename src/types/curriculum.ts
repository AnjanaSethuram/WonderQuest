export type ActiveAge = 6 | 7 | 8;
export type ComingSoonAge = 9 | 10 | 11 | 12;
export type AnyAge = ActiveAge | ComingSoonAge;

export type SubjectId = 'english' | 'mathematics' | 'science' | 'brain-gym';

export type TopicId =
  | 'parts-of-speech'
  | 'sentences'
  | 'articles'
  | 'verbs'
  | 'addition'
  | 'subtraction'
  | 'time'
  | 'money'
  | 'measurements'
  | 'multiplication'
  | 'tricky-tables'
  | 'division'
  | 'fractions'
  | 'seasons'
  | 'clothes'
  | 'neighbourhood'
  | 'solar-system'
  | 'early-humans'
  | 'visual-coding'
  | 'kid-sudoku'
  | 'image-puzzles';

export interface LessonCard {
  heading: string;
  explanation: string;
  examples: { label: string; detail: string; highlight?: string }[];
  visualType?:
    | 'parts-of-speech'
    | 'sentence-parts'
    | 'articles-vowels'
    | 'verb-action'
    | 'place-value-add'
    | 'place-value-sub'
    | 'clock-quarters'
    | 'indian-rupees'
    | 'measurement-units'
    | 'multiplication-array'
    | 'tables-tricks'
    | 'division-sharing'
    | 'fraction-bars'
    | 'seasons-cycle'
    | 'clothes-fabrics'
    | 'neighbourhood-map'
    | 'solar-orbit'
    | 'early-humans-timeline'
    | 'coding-blocks'
    | 'sudoku-logic'
    | 'puzzle-grid';
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'fill-blank';
  prompt: string;
  hint?: string;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  explanation: string;
}

export interface AgeTopicVariant {
  levelSummary: string;
  lessonIntro: string;
  cards: LessonCard[];
  keyTakeaways: string[];
  quiz: QuizQuestion[];
}

export interface TopicDefinition {
  id: TopicId;
  subject: SubjectId;
  order: number;
  title: string;
  shortDesc: string;
  gameTitle: string;
  gameInstructions: string;
  variants: Record<ActiveAge, AgeTopicVariant>;
}

export interface ComingSoonAgeInfo {
  age: ComingSoonAge;
  gradeLabel: string;
  headline: string;
  previewTopics: { subject: string; topics: string[] }[];
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  iconName: 'star' | 'book' | 'rocket' | 'planet' | 'trophy' | 'sparkles';
  accentClass: string;
}

export type MascotId = 'astro-owl' | 'robo-pup' | 'rocket-dino' | 'space-fox';

export type AccessoryId =
  | 'star-badge'
  | 'cool-shades'
  | 'wizard-hat'
  | 'space-helmet'
  | 'gold-cape'
  | 'royal-crown';

export interface MascotAccessory {
  id: AccessoryId;
  name: string;
  description: string;
  starCost: number;
  slot: 'head' | 'eyes' | 'body' | 'badge';
}

export interface ProgressState {
  studentName: string;
  selectedAge: ActiveAge;
  completedLessons: Record<string, boolean>; // key: `${age}:${topicId}`
  quizStars: Record<string, number>; // key: `${age}:${topicId}` -> 0..3
  gamesWon: Record<string, number>; // key: `${age}:${topicId}` -> win count
  brainGymStars: number;
  brainGymSolved: Record<string, boolean>;
  soundEnabled: boolean;
  selectedMascot: MascotId;
  unlockedAccessories: AccessoryId[];
  equippedAccessories: AccessoryId[];
  spentStars: number;
}
