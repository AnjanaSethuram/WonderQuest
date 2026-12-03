import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import type { ActiveAge } from '../../types/curriculum';
import { GameShell } from './GameShell';

interface GameProps {
  age: ActiveAge;
  onWin: () => void;
}

/* -------------------------------------------------------------------------- */
/* 1. WORD-SORTING BASKET (Parts of Speech)                                   */
/* -------------------------------------------------------------------------- */
type WordCategory = 'Noun' | 'Verb' | 'Adjective';
interface SortWordItem {
  id: string;
  word: string;
  category: WordCategory;
}

const SORT_WORDS_BY_AGE: Record<ActiveAge, SortWordItem[]> = {
  6: [
    { id: 'w1', word: 'apple', category: 'Noun' },
    { id: 'w2', word: 'jump', category: 'Verb' },
    { id: 'w3', word: 'blue', category: 'Adjective' },
    { id: 'w4', word: 'puppy', category: 'Noun' },
    { id: 'w5', word: 'run', category: 'Verb' },
    { id: 'w6', word: 'happy', category: 'Adjective' },
    { id: 'w7', word: 'school', category: 'Noun' },
    { id: 'w8', word: 'sing', category: 'Verb' },
    { id: 'w9', word: 'tall', category: 'Adjective' },
  ],
  7: [
    { id: 'w1', word: 'library', category: 'Noun' },
    { id: 'w2', word: 'sprint', category: 'Verb' },
    { id: 'w3', word: 'crunchy', category: 'Adjective' },
    { id: 'w4', word: 'rocket', category: 'Noun' },
    { id: 'w5', word: 'paint', category: 'Verb' },
    { id: 'w6', word: 'fluffy', category: 'Adjective' },
    { id: 'w7', word: 'river', category: 'Noun' },
    { id: 'w8', word: 'giggle', category: 'Verb' },
    { id: 'w9', word: 'shiny', category: 'Adjective' },
  ],
  8: [
    { id: 'w1', word: 'astronaut', category: 'Noun' },
    { id: 'w2', word: 'explore', category: 'Verb' },
    { id: 'w3', word: 'enormous', category: 'Adjective' },
    { id: 'w4', word: 'compass', category: 'Noun' },
    { id: 'w5', word: 'discover', category: 'Verb' },
    { id: 'w6', word: 'ancient', category: 'Adjective' },
    { id: 'w7', word: 'island', category: 'Noun' },
    { id: 'w8', word: 'whisper', category: 'Verb' },
    { id: 'w9', word: 'curious', category: 'Adjective' },
  ],
};

export const WordSortingBasketGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const [words, setWords] = useState<SortWordItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [feedback, setFeedback] = useState<string>('Drag a word into a basket, or tap a word then tap its basket!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    const pool = [...SORT_WORDS_BY_AGE[age]].sort(() => Math.random() - 0.5);
    setWords(pool);
    setSelectedId(pool[0]?.id ?? null);
    setScore(0);
    setTimeLeft(60);
    setFeedback('Drag any word into Noun, Verb, or Adjective—or tap a word then tap a basket!');
    setStatus('playing');
  }, [age]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    if (status !== 'playing') return;
    const t = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setStatus('lost');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [status]);

  const placeWordInBasket = (wordId: string, basket: WordCategory) => {
    if (status !== 'playing') return;
    const item = words.find((w) => w.id === wordId);
    if (!item) return;

    if (item.category === basket) {
      playFx('success');
      const remaining = words.filter((w) => w.id !== wordId);
      setWords(remaining);
      setScore((s) => s + 10);
      setSelectedId(remaining[0]?.id ?? null);
      setFeedback(`Awesome! "${item.word}" is a ${basket}!`);
      if (remaining.length === 0) {
        setStatus('won');
        onWin();
      }
    } else {
      playFx('error');
      setFeedback(`Not quite! "${item.word}" is not a ${basket}. Try another basket!`);
    }
  };

  const buckets: { cat: WordCategory; hint: string; style: string }[] = [
    { cat: 'Noun', hint: 'Person, place, animal, thing', style: 'border-blue-300 bg-blue-50 hover:bg-blue-100 text-blue-900' },
    { cat: 'Verb', hint: 'Action or doing word', style: 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900' },
    { cat: 'Adjective', hint: 'Describing word', style: 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900' },
  ];

  return (
    <GameShell
      title="Word-Sorting Basket"
      instructions="Sort all 9 words into the Noun, Verb, or Adjective baskets before the timer hits zero!"
      scoreValue={score}
      roundLabel={`${9 - words.length}/9 Sorted`}
      timerSeconds={timeLeft}
      status={status}
      winHeadline="Grammar Basket Master!"
      winSummary={`You sorted all 9 words with ${timeLeft} seconds left on the clock!`}
      onRestart={initGame}
    >
      <p className="mb-4 rounded-xl bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200">
        {feedback}
      </p>

      <div className="mb-6 flex flex-wrap gap-2.5">
        {words.map((item) => {
          const isSelected = selectedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', item.id);
                setSelectedId(item.id);
              }}
              onClick={() => {
                playFx('click');
                setSelectedId(item.id);
              }}
              className={`rounded-xl border-2 px-4 py-2.5 text-base font-bold transition-transform cursor-grab active:cursor-grabbing select-none ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-600 text-white scale-105 shadow-sm'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300'
              }`}
            >
              {item.word}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {buckets.map((b) => (
          <button
            key={b.cat}
            type="button"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const draggedId = e.dataTransfer.getData('text/plain') || selectedId;
              if (draggedId) placeWordInBasket(draggedId, b.cat);
            }}
            onClick={() => {
              if (selectedId) placeWordInBasket(selectedId, b.cat);
            }}
            className={`flex min-h-[120px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition-colors cursor-pointer ${b.style}`}
          >
            <span className="text-lg font-extrabold">{b.cat} Basket</span>
            <span className="mt-1 text-xs font-medium opacity-80">{b.hint}</span>
            <span className="mt-3 text-xs font-bold underline">Drop or Tap Here</span>
          </button>
        ))}
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. SENTENCE BUILDER SCRAMBLE (Sentences)                                   */
/* -------------------------------------------------------------------------- */
interface SentencePuzzle {
  words: string[];
  clue: string;
}

const SENTENCE_PUZZLES: Record<ActiveAge, SentencePuzzle[]> = {
  6: [
    { words: ['The', 'happy', 'dog', 'barks.'], clue: 'Starts with capital "The" and ends with "."' },
    { words: ['Birds', 'fly', 'in', 'the', 'sky.'], clue: 'Subject: Birds · Predicate: fly in the sky.' },
    { words: ['Where', 'is', 'my', 'red', 'hat?'], clue: 'A question ending with "?"' },
  ],
  7: [
    { words: ['Two', 'green', 'frogs', 'hopped', 'away.'], clue: 'Subject first, then action!' },
    { words: ['Did', 'you', 'pack', 'your', 'lunch?'], clue: 'Starts with "Did" and ends with "?"' },
    { words: ['Our', 'class', 'planted', 'three', 'trees.'], clue: 'Naming part + telling part' },
  ],
  8: [
    { words: ['Meera', 'and', 'Dev', 'built', 'a', 'kite.'], clue: 'Compound subject joined by "and"' },
    { words: ['Every', 'planet', 'orbits', 'around', 'the', 'Sun.'], clue: 'A science fact sentence!' },
    { words: ['Have', 'you', 'seen', 'a', 'bright', 'comet?'], clue: 'Starts with "Have" and ends with "?"' },
  ],
};

export const SentenceScrambleGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const puzzles = SENTENCE_PUZZLES[age];
  const [roundIdx, setRoundIdx] = useState(0);
  const [bank, setBank] = useState<{ id: string; text: string }[]>([]);
  const [built, setBuilt] = useState<{ id: string; text: string }[]>([]);
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const loadRound = useCallback(
    (idx: number) => {
      const target = puzzles[idx];
      const tokens = target.words.map((text, i) => ({ id: `${idx}-${i}-${text}`, text }));
      let shuffled = [...tokens].sort(() => Math.random() - 0.5);
      if (shuffled.map((t) => t.text).join(' ') === target.words.join(' ')) {
        shuffled = [...shuffled.slice(1), shuffled[0]];
      }
      setBank(shuffled);
      setBuilt([]);
      setFeedback(target.clue);
    },
    [puzzles]
  );

  const initGame = useCallback(() => {
    setRoundIdx(0);
    setStatus('playing');
    loadRound(0);
  }, [loadRound]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const moveToBuilt = (tokenId: string) => {
    const found = bank.find((t) => t.id === tokenId);
    if (!found) return;
    playFx('click');
    setBank((prev) => prev.filter((t) => t.id !== tokenId));
    setBuilt((prev) => [...prev, found]);
  };

  const moveToBank = (tokenId: string) => {
    const found = built.find((t) => t.id === tokenId);
    if (!found) return;
    playFx('click');
    setBuilt((prev) => prev.filter((t) => t.id !== tokenId));
    setBank((prev) => [...prev, found]);
  };

  const checkSentence = () => {
    const target = puzzles[roundIdx].words.join(' ');
    const attempt = built.map((t) => t.text).join(' ');
    if (attempt === target) {
      playFx('success');
      if (roundIdx + 1 >= puzzles.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback('Spot on! Here comes the next scrambled sentence!');
        const next = roundIdx + 1;
        setRoundIdx(next);
        loadRound(next);
      }
    } else {
      playFx('error');
      setFeedback('Almost! Check the capital letter at the start and the punctuation mark at the end.');
    }
  };

  return (
    <GameShell
      title="Sentence Builder Scramble"
      instructions="Drag or tap word tiles from the Word Bank into the Sentence Track in the right order."
      roundLabel={`Sentence ${roundIdx + 1} of ${puzzles.length}`}
      scoreValue={`${roundIdx * 100}`}
      status={status}
      winHeadline="Sentence Architect!"
      winSummary="You unscrambled every sentence with perfect capital letters and punctuation!"
      onRestart={initGame}
    >
      <p className="mb-4 text-sm font-medium text-blue-800 bg-blue-50 border border-blue-200 rounded-xl px-4 py-2.5">
        Clue: {feedback}
      </p>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const id = e.dataTransfer.getData('text/plain');
          if (id) moveToBuilt(id);
        }}
        className="min-h-[88px] rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50/50 p-4 flex flex-wrap items-center gap-2.5"
      >
        {built.length === 0 ? (
          <span className="text-sm text-indigo-500 font-medium">
            Drop or tap words here to build your sentence...
          </span>
        ) : (
          built.map((token) => (
            <button
              key={token.id}
              type="button"
              onClick={() => moveToBank(token.id)}
              className="rounded-xl border border-indigo-600 bg-indigo-600 px-4 py-2 text-base font-bold text-white shadow-sm hover:bg-indigo-700 cursor-pointer"
            >
              {token.text}
            </button>
          ))
        )}
      </div>

      <div className="mt-5">
        <div className="text-xs font-semibold text-slate-500 mb-2">Word Bank (tap or drag):</div>
        <div className="flex flex-wrap gap-2.5 min-h-[52px]">
          {bank.map((token) => (
            <button
              key={token.id}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', token.id)}
              onClick={() => moveToBuilt(token.id)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-base font-bold text-slate-800 hover:border-indigo-400 hover:bg-slate-50 cursor-grab active:cursor-grabbing"
            >
              {token.text}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={checkSentence}
          disabled={bank.length > 0}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <CheckCircle2 className="h-4 w-4" />
          Check Sentence
        </button>
        <button
          type="button"
          onClick={() => loadRound(roundIdx)}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          Clear Track
        </button>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. BALLOON POP ARTICLES (a, an, the)                                       */
/* -------------------------------------------------------------------------- */
interface ArticlePrompt {
  phrase: string;
  answer: 'a' | 'an' | 'the';
  clue: string;
}

const ARTICLE_ROUNDS: Record<ActiveAge, ArticlePrompt[]> = {
  6: [
    { phrase: '___ apple', answer: 'an', clue: 'Starts with vowel sound "a"' },
    { phrase: '___ bicycle', answer: 'a', clue: 'Starts with consonant sound "b"' },
    { phrase: '___ Sun', answer: 'the', clue: 'One special Sun in our sky!' },
    { phrase: '___ umbrella', answer: 'an', clue: 'Starts with vowel sound "u"' },
    { phrase: '___ puppy', answer: 'a', clue: 'Starts with consonant sound "p"' },
  ],
  7: [
    { phrase: '___ igloo', answer: 'an', clue: 'Short "i" vowel sound' },
    { phrase: '___ hour', answer: 'an', clue: 'Watch out! The "h" is silent!' },
    { phrase: '___ Moon', answer: 'the', clue: 'Unique object orbiting Earth' },
    { phrase: '___ mango tree', answer: 'a', clue: 'Starts with "m" sound' },
    { phrase: '___ astronaut', answer: 'an', clue: 'Starts with vowel sound "a"' },
  ],
  8: [
    { phrase: '___ honest friend', answer: 'an', clue: 'Silent "h" -> starts with "o" sound' },
    { phrase: '___ uniform', answer: 'a', clue: 'Starts with "yoo" consonant sound' },
    { phrase: '___ Pacific Ocean', answer: 'the', clue: 'Specific named ocean' },
    { phrase: '___ useful compass', answer: 'a', clue: '"Useful" starts with a "y" sound' },
    { phrase: '___ tallest mountain', answer: 'the', clue: 'Superlative (-est) takes "the"' },
  ],
};

export const BalloonPopArticlesGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const rounds = ARTICLE_ROUNDS[age];
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [poppedMsg, setPoppedMsg] = useState('Pop the balloon with the matching article!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setIdx(0);
    setScore(0);
    setPoppedMsg('Pop the balloon with the matching article!');
    setStatus('playing');
  }, []);

  const current = rounds[idx];

  const handlePop = (choice: 'a' | 'an' | 'the') => {
    if (choice === current.answer) {
      playFx('success');
      setScore((s) => s + 20);
      if (idx + 1 >= rounds.length) {
        setStatus('won');
        onWin();
      } else {
        setPoppedMsg(`Pop! "${choice} ${current.phrase.replace('___ ', '')}" is right!`);
        setIdx((i) => i + 1);
      }
    } else {
      playFx('error');
      setPoppedMsg(`Oops! Hint: ${current.clue}`);
    }
  };

  const balloons: { art: 'a' | 'an' | 'the'; bg: string }[] = [
    { art: 'a', bg: 'bg-sky-500 hover:bg-sky-600' },
    { art: 'an', bg: 'bg-rose-500 hover:bg-rose-600' },
    { art: 'the', bg: 'bg-amber-500 hover:bg-amber-600' },
  ];

  return (
    <GameShell
      title="Balloon Pop Articles"
      instructions="Read the noun clue and click or tap the balloon carrying the correct article (a, an, or the)."
      roundLabel={`Clue ${idx + 1} of ${rounds.length}`}
      scoreValue={score}
      status={status}
      winHeadline="Balloon Pop Champion!"
      winSummary={`You popped every single article balloon correctly with ${score} points!`}
      onRestart={initGame}
    >
      <div className="rounded-2xl border border-slate-200 bg-sky-50/70 p-6 text-center">
        <div className="text-sm font-medium text-sky-900">{poppedMsg}</div>
        <div className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {current.phrase}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          {balloons.map((b, bIndex) => (
            <button
              key={b.art}
              type="button"
              onClick={() => handlePop(b.art)}
              style={{ animationDelay: `${bIndex * 0.4}s` }}
              className="group flex flex-col items-center cursor-pointer focus-visible:outline-none"
            >
              <span
                className={`animate-float flex h-24 w-20 items-center justify-center rounded-full text-2xl font-extrabold text-white shadow-md transition-transform group-hover:scale-110 ${b.bg}`}
              >
                {b.art}
              </span>
              <span className="h-8 w-0.5 bg-slate-400" />
            </button>
          ))}
        </div>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. ACTION CHARADES MATCH (Verbs)                                           */
/* -------------------------------------------------------------------------- */
interface CharadeItem {
  prompt: string;
  scene: string;
  correctVerb: string;
  choices: string[];
}

const CHARADE_ITEMS: Record<ActiveAge, CharadeItem[]> = {
  6: [
    { prompt: 'A frog leaps high over a lily pad!', scene: 'Frog leaping across pond', correctVerb: 'jumps', choices: ['jumps', 'sleeps', 'reads', 'table'] },
    { prompt: 'I ___ six years old today.', scene: 'Birthday cake with 6 candles', correctVerb: 'am', choices: ['am', 'is', 'are', 'run'] },
    { prompt: 'Two puppies ___ playing with a ball.', scene: 'Two happy puppies', correctVerb: 'are', choices: ['is', 'am', 'are', 'blue'] },
    { prompt: 'Maya ___ a sweet mango.', scene: 'Girl biting into a mango', correctVerb: 'eats', choices: ['eats', 'flies', 'swims', 'chair'] },
  ],
  7: [
    { prompt: 'The artist ___ painting a bright rainbow.', scene: 'Brush sweeping colors on canvas', correctVerb: 'is', choices: ['is', 'am', 'are', 'paint'] },
    { prompt: 'Dolphins ___ gracefully through blue waves.', scene: 'Dolphins diving in ocean', correctVerb: 'swim', choices: ['swim', 'bake', 'read', 'is'] },
    { prompt: 'All the musicians ___ tuning their drums.', scene: 'Three kids holding drums', correctVerb: 'are', choices: ['is', 'am', 'are', 'drum'] },
    { prompt: 'A chef ___ hot soup in a big pot.', scene: 'Chef with wooden spoon', correctVerb: 'stirs', choices: ['stirs', 'flies', 'sleeps', 'spoon'] },
  ],
  8: [
    { prompt: 'The astronauts ___ floating inside the space station.', scene: 'Two astronauts waving in zero-G', correctVerb: 'are', choices: ['is', 'am', 'are', 'was'] },
    { prompt: 'Kavya ___ a tricky math puzzle in her mind.', scene: 'Girl with glowing lightbulb idea', correctVerb: 'solves', choices: ['solves', 'table', 'orange', 'am'] },
    { prompt: 'Neither the lock nor the key ___ missing.', scene: 'Brass lock beside key', correctVerb: 'is', choices: ['is', 'are', 'am', 'were'] },
    { prompt: 'The explorer ___ carefully across the rope bridge.', scene: 'Hiker crossing canyon bridge', correctVerb: 'walks', choices: ['walks', 'melts', 'barks', 'is'] },
  ],
};

export const ActionCharadesGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const items = CHARADE_ITEMS[age];
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [hintText, setHintText] = useState('Drag or tap the right verb into the Action Stage!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setIdx(0);
    setScore(0);
    setHintText('Drag or tap the right verb into the Action Stage!');
    setStatus('playing');
  }, []);

  const current = items[idx];

  const handleChoose = (verb: string) => {
    if (verb === current.correctVerb) {
      playFx('success');
      setScore((s) => s + 25);
      if (idx + 1 >= items.length) {
        setStatus('won');
        onWin();
      } else {
        setHintText(`Great match! "${current.correctVerb}" completes the action!`);
        setIdx((i) => i + 1);
      }
    } else {
      playFx('error');
      setHintText(`"${verb}" does not fit this action. Look closely at the scene and subject!`);
    }
  };

  const shuffledChoices = useMemo(
    () => [...current.choices].sort(() => Math.random() - 0.5),
    [current]
  );

  return (
    <GameShell
      title="Action Charades Match"
      instructions="Match each animated action scene to the right action or helping verb (drag to the stage or tap a card)."
      roundLabel={`Scene ${idx + 1} of ${items.length}`}
      scoreValue={score}
      status={status}
      winHeadline="Verb Superstar!"
      winSummary="You matched every action and helping verb with 100% energy!"
      onRestart={initGame}
    >
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const v = e.dataTransfer.getData('text/plain');
          if (v) handleChoose(v);
        }}
        className="rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/70 p-6 text-center"
      >
        <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800">
          <Sparkles className="h-4 w-4" />
          <span>Scene Cue: {current.scene}</span>
        </div>
        <p className="mt-3 text-xl sm:text-2xl font-bold text-slate-900">
          {current.prompt}
        </p>
        <p className="mt-2 text-sm text-slate-600">{hintText}</p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {shuffledChoices.map((verb) => (
          <button
            key={verb}
            type="button"
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', verb)}
            onClick={() => handleChoose(verb)}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-4 text-lg font-bold text-slate-800 hover:border-emerald-500 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <Volume2 className="h-4 w-4 text-emerald-600" />
            {verb}
          </button>
        ))}
      </div>
    </GameShell>
  );
};
