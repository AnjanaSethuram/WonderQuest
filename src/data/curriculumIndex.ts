import { ILLUSTRATIONS } from '../assets/illustrations';
import type { ActiveAge, ComingSoonAgeInfo, SubjectId, TopicDefinition, TopicId } from '../types/curriculum';
import { BRAIN_GYM_TOPICS } from './brainGymCurriculum';
import { ENGLISH_TOPICS } from './englishCurriculum';
import { MATH_TOPICS } from './mathCurriculum';
import { SCIENCE_TOPICS } from './scienceCurriculum';

export const ALL_TOPICS: TopicDefinition[] = [
  ...ENGLISH_TOPICS,
  ...MATH_TOPICS,
  ...SCIENCE_TOPICS,
  ...BRAIN_GYM_TOPICS,
];

export const SUBJECT_META: Record<
  SubjectId,
  {
    id: SubjectId;
    name: string;
    tagline: string;
    bannerImg: string;
    accentBg: string;
    accentText: string;
    accentBorder: string;
    activeTabClass: string;
    topics: TopicDefinition[];
  }
> = {
  english: {
    id: 'english',
    name: 'English',
    tagline: 'Words, sentences, grammar helpers, and storytelling confidence.',
    bannerImg: ILLUSTRATIONS.englishBanner,
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-700',
    accentBorder: 'border-blue-200',
    activeTabClass: 'bg-blue-600 text-white shadow-sm',
    topics: ENGLISH_TOPICS,
  },
  mathematics: {
    id: 'mathematics',
    name: 'Mathematics',
    tagline: 'Place value, clocks, Indian Rupees, multiplication tricks, and fractions.',
    bannerImg: ILLUSTRATIONS.mathBanner,
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-800',
    accentBorder: 'border-amber-200',
    activeTabClass: 'bg-amber-600 text-white shadow-sm',
    topics: MATH_TOPICS,
  },
  science: {
    id: 'science',
    name: 'Science',
    tagline: 'Seasons, fabrics, community helpers, planets, and early human history.',
    bannerImg: ILLUSTRATIONS.scienceBanner,
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-800',
    accentBorder: 'border-emerald-200',
    activeTabClass: 'bg-emerald-600 text-white shadow-sm',
    topics: SCIENCE_TOPICS,
  },
  'brain-gym': {
    id: 'brain-gym',
    name: 'Brain Gym & Coding 🧩',
    tagline: 'Visual block coding, kid-friendly Sudoku logic, and illustrated image puzzles.',
    bannerImg: '',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-800',
    accentBorder: 'border-violet-200',
    activeTabClass: 'bg-violet-600 text-white shadow-sm',
    topics: BRAIN_GYM_TOPICS,
  },
};

export const ACTIVE_AGE_META: Record<
  ActiveAge,
  {
    age: ActiveAge;
    gradeLabel: string;
    focusSummary: string;
    accentClass: string;
  }
> = {
  6: {
    age: 6,
    gradeLabel: 'Grade 1 Explorers',
    focusSummary: 'Numbers up to 100, simple sentences, vowel sounds, seasons, and early discoveries.',
    accentClass: 'border-sky-200 bg-sky-50/70 hover:border-sky-400',
  },
  7: {
    age: 7,
    gradeLabel: 'Grade 2 Builders',
    focusSummary: 'Numbers up to 500, quarter-hour clocks, ₹200 shopping bills, tables 6–9, and solar orbits.',
    accentClass: 'border-amber-200 bg-amber-50/70 hover:border-amber-400',
  },
  8: {
    age: 8,
    gradeLabel: 'Grade 3 Challengers',
    focusSummary: 'Sums to 1000 with double carry/borrow, remainders, equivalent fractions, and Stone Age crafts.',
    accentClass: 'border-emerald-200 bg-emerald-50/70 hover:border-emerald-400',
  },
};

export const COMING_SOON_AGES: ComingSoonAgeInfo[] = [
  {
    age: 9,
    gradeLabel: 'Grade 4 Pioneers',
    headline: 'Launching Soon: Decimals, Ecosystems & Creative Paragraphs',
    previewTopics: [
      { subject: 'English', topics: ['Tenses & Adverbs', 'Paragraph Craft', 'Similes & Metaphors'] },
      { subject: 'Mathematics', topics: ['Long Division', 'Decimals & Tenths', 'Area & Perimeter'] },
      { subject: 'Science', topics: ['Food Chains & Habitats', 'States of Matter', 'Simple Machines'] },
    ],
  },
  {
    age: 10,
    gradeLabel: 'Grade 5 Navigators',
    headline: 'Launching Soon: Percentages, Human Body & Persuasive Writing',
    previewTopics: [
      { subject: 'English', topics: ['Prepositions & Conjunctions', 'Direct & Indirect Speech', 'Persuasive Essays'] },
      { subject: 'Mathematics', topics: ['Fractions & Percentages', 'Angles & Triangles', 'Volume of Cuboids'] },
      { subject: 'Science', topics: ['Circulatory & Digestive Systems', 'Force, Friction & Gravity', 'Water Cycle'] },
    ],
  },
  {
    age: 11,
    gradeLabel: 'Grade 6 Scholars',
    headline: 'Launching Soon: Ratios, Algebra Basics & Electricity',
    previewTopics: [
      { subject: 'English', topics: ['Active & Passive Voice', 'Clauses & Complex Sentences', 'Reading Inference'] },
      { subject: 'Mathematics', topics: ['Ratios & Proportions', 'Intro to Algebra', 'Integers & Number Lines'] },
      { subject: 'Science', topics: ['Electric Circuits', 'Light & Shadows', 'Plant Photosynthesis'] },
    ],
  },
  {
    age: 12,
    gradeLabel: 'Grade 7 Inventors',
    headline: 'Launching Soon: Equations, Cells & Critical Rhetoric',
    previewTopics: [
      { subject: 'English', topics: ['Rhetoric & Debate', 'Idioms & Literary Devices', 'Essay Structure'] },
      { subject: 'Mathematics', topics: ['Linear Equations', 'Probability & Data Charts', 'Exponents'] },
      { subject: 'Science', topics: ['Microscopic Cells', 'Acids, Bases & Reactions', 'Heat & Energy'] },
    ],
  },
];

export function getTopicById(topicId: TopicId): TopicDefinition {
  const found = ALL_TOPICS.find((t) => t.id === topicId);
  if (!found) {
    throw new Error(`Unknown topicId: ${topicId}`);
  }
  return found;
}
