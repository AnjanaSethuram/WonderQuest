import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Bug,
  CheckCircle2,
  CornerUpLeft,
  CornerUpRight,
  Play,
  Repeat,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { useSpeech } from '../../context/SpeechContext';
import type { ActiveAge } from '../../types/curriculum';
import { ReadAloudButton } from '../ReadAloudButton';

type CodingLevelId = 'sequencer' | 'loops' | 'debugger';
type Direction = 'N' | 'E' | 'S' | 'W';
type BasicAction = 'forward' | 'left' | 'right';

type CodeBlock =
  | { id: string; kind: 'action'; action: BasicAction }
  | { id: string; kind: 'repeat'; count: number; action: BasicAction };

interface Coord {
  r: number;
  c: number;
}

interface CodingPuzzle {
  title: string;
  subtitle: string;
  mode: CodingLevelId;
  start: Coord;
  startDir: Direction;
  goal?: Coord;
  gems?: Coord[];
  rocks: Coord[];
  puddles: Coord[];
  maxBlocks: number;
  allowRepeat: boolean;
  initialBlocks?: CodeBlock[];
  bugHint?: string;
}

interface ExpandedStep {
  blockIndex: number;
  action: BasicAction;
  passIndex?: number;
  passTotal?: number;
}

const DIR_DELTA: Record<Direction, { dr: number; dc: number; deg: number; label: string }> = {
  N: { dr: -1, dc: 0, deg: 0, label: 'North (Up)' },
  E: { dr: 0, dc: 1, deg: 90, label: 'East (Right)' },
  S: { dr: 1, dc: 0, deg: 180, label: 'South (Down)' },
  W: { dr: 0, dc: -1, deg: 270, label: 'West (Left)' },
};

function turnLeft(dir: Direction): Direction {
  const order: Direction[] = ['N', 'W', 'S', 'E'];
  return order[(order.indexOf(dir) + 1) % 4];
}

function turnRight(dir: Direction): Direction {
  const order: Direction[] = ['N', 'E', 'S', 'W'];
  return order[(order.indexOf(dir) + 1) % 4];
}

function sameCoord(a: Coord, b: Coord): boolean {
  return a.r === b.r && a.c === b.c;
}

function makeBlockId(): string {
  return Math.random().toString(36).slice(2, 9);
}

function buildPuzzle(mode: CodingLevelId, age: ActiveAge): CodingPuzzle {
  if (mode === 'sequencer') {
    if (age === 6) {
      return {
        title: 'Game A: Robo-Path Sequencer',
        subtitle: 'Snap Forward and Turn blocks in order so Robo reaches the glowing Battery!',
        mode: 'sequencer',
        start: { r: 4, c: 0 },
        startDir: 'E',
        goal: { r: 2, c: 2 },
        rocks: [
          { r: 4, c: 3 },
          { r: 1, c: 1 },
        ],
        puddles: [
          { r: 3, c: 0 },
          { r: 2, c: 4 },
        ],
        maxBlocks: 8,
        allowRepeat: false,
      };
    }
    if (age === 7) {
      return {
        title: 'Game A: Robo-Path Sequencer',
        subtitle: 'Weave past rocks and puddles to deliver power to the top-right Battery!',
        mode: 'sequencer',
        start: { r: 4, c: 0 },
        startDir: 'N',
        goal: { r: 0, c: 4 },
        rocks: [
          { r: 2, c: 0 },
          { r: 1, c: 1 },
          { r: 3, c: 3 },
        ],
        puddles: [
          { r: 0, c: 2 },
          { r: 1, c: 4 },
        ],
        maxBlocks: 12,
        allowRepeat: false,
      };
    }
    return {
      title: 'Game A: Robo-Path Sequencer',
      subtitle: 'Plan a smart winding route around every obstacle to reach the Battery!',
      mode: 'sequencer',
      start: { r: 4, c: 1 },
      startDir: 'N',
      goal: { r: 0, c: 3 },
      rocks: [
        { r: 3, c: 1 },
        { r: 1, c: 1 },
        { r: 2, c: 4 },
      ],
      puddles: [
        { r: 4, c: 3 },
        { r: 1, c: 3 },
      ],
      maxBlocks: 12,
      allowRepeat: false,
    };
  }

  if (mode === 'loops') {
    if (age === 6) {
      return {
        title: 'Game B: Loop-a-Lot Collector',
        subtitle: 'Collect all 4 Gems in a row using a Repeat Loop block (max 2 blocks)!',
        mode: 'loops',
        start: { r: 2, c: 0 },
        startDir: 'E',
        gems: [
          { r: 2, c: 1 },
          { r: 2, c: 2 },
          { r: 2, c: 3 },
          { r: 2, c: 4 },
        ],
        rocks: [
          { r: 1, c: 2 },
          { r: 3, c: 2 },
        ],
        puddles: [],
        maxBlocks: 2,
        allowRepeat: true,
      };
    }
    if (age === 7) {
      return {
        title: 'Game B: Loop-a-Lot Collector',
        subtitle: 'Turn Robo toward the gem row, then use 1 Repeat Loop to grab all 4 Gems (max 2 blocks)!',
        mode: 'loops',
        start: { r: 4, c: 0 },
        startDir: 'N',
        gems: [
          { r: 4, c: 1 },
          { r: 4, c: 2 },
          { r: 4, c: 3 },
          { r: 4, c: 4 },
        ],
        rocks: [{ r: 2, c: 1 }],
        puddles: [
          { r: 3, c: 0 },
          { r: 3, c: 2 },
        ],
        maxBlocks: 2,
        allowRepeat: true,
      };
    }
    return {
      title: 'Game B: Loop-a-Lot Collector',
      subtitle: 'Chain two Repeat Loops around a corner to collect all 6 Gems in 3 blocks or fewer!',
      mode: 'loops',
      start: { r: 4, c: 0 },
      startDir: 'E',
      gems: [
        { r: 4, c: 1 },
        { r: 4, c: 2 },
        { r: 4, c: 3 },
        { r: 3, c: 3 },
        { r: 2, c: 3 },
        { r: 1, c: 3 },
      ],
      rocks: [
        { r: 3, c: 1 },
        { r: 1, c: 1 },
      ],
      puddles: [
        { r: 4, c: 4 },
        { r: 0, c: 3 },
      ],
      maxBlocks: 3,
      allowRepeat: true,
    };
  }

  // Bug Detective
  if (age === 6) {
    return {
      title: 'Game C: Bug Detective',
      subtitle: 'This code sends Robo into a puddle! Tap the wrong block to fix it.',
      mode: 'debugger',
      start: { r: 3, c: 0 },
      startDir: 'E',
      goal: { r: 1, c: 2 },
      rocks: [{ r: 3, c: 3 }],
      puddles: [{ r: 4, c: 2 }],
      maxBlocks: 6,
      allowRepeat: false,
      bugHint: 'Find the 1 broken turn block (Block #3) and change it!',
      initialBlocks: [
        { id: 'b1', kind: 'action', action: 'forward' },
        { id: 'b2', kind: 'action', action: 'forward' },
        { id: 'b3', kind: 'action', action: 'right' },
        { id: 'b4', kind: 'action', action: 'forward' },
        { id: 'b5', kind: 'action', action: 'forward' },
      ],
    };
  }
  if (age === 7) {
    return {
      title: 'Game C: Bug Detective',
      subtitle: 'Spot the 1 broken block in this sequence so Robo reaches the Battery safely!',
      mode: 'debugger',
      start: { r: 4, c: 1 },
      startDir: 'N',
      goal: { r: 2, c: 4 },
      rocks: [
        { r: 2, c: 1 },
        { r: 1, c: 2 },
        { r: 0, c: 4 },
      ],
      puddles: [
        { r: 3, c: 1 },
        { r: 4, c: 4 },
      ],
      maxBlocks: 8,
      allowRepeat: false,
      bugHint: 'Watch Step #4—Robo walks straight into a puddle instead of turning!',
      initialBlocks: [
        { id: 'b1', kind: 'action', action: 'right' },
        { id: 'b2', kind: 'action', action: 'forward' },
        { id: 'b3', kind: 'action', action: 'forward' },
        { id: 'b4', kind: 'action', action: 'forward' },
        { id: 'b5', kind: 'action', action: 'forward' },
        { id: 'b6', kind: 'action', action: 'forward' },
        { id: 'b7', kind: 'action', action: 'right' },
        { id: 'b8', kind: 'action', action: 'forward' },
      ],
    };
  }
  return {
    title: 'Game C: Bug Detective',
    subtitle: 'Find and fix 2 sneaky bugs hidden inside Robo’s program!',
    mode: 'debugger',
    start: { r: 4, c: 0 },
    startDir: 'N',
    goal: { r: 0, c: 2 },
    rocks: [
      { r: 2, c: 0 },
      { r: 2, c: 3 },
      { r: 1, c: 1 },
    ],
    puddles: [
      { r: 4, c: 2 },
      { r: 0, c: 0 },
    ],
    maxBlocks: 8,
    allowRepeat: false,
    bugHint: 'Check Block #2 (crash near start) and Block #5 (wrong turn near the middle)!',
    initialBlocks: [
      { id: 'b1', kind: 'action', action: 'forward' },
      { id: 'b2', kind: 'action', action: 'forward' },
      { id: 'b3', kind: 'action', action: 'forward' },
      { id: 'b4', kind: 'action', action: 'forward' },
      { id: 'b5', kind: 'action', action: 'right' },
      { id: 'b6', kind: 'action', action: 'forward' },
      { id: 'b7', kind: 'action', action: 'forward' },
      { id: 'b8', kind: 'action', action: 'forward' },
    ],
  };
}

const ACTION_META: Record<
  BasicAction,
  { label: string; short: string; colorClass: string; Icon: React.FC<{ className?: string }> }
> = {
  forward: {
    label: 'Move Forward ⬆️',
    short: 'Forward ⬆️',
    colorClass: 'border-sky-300 bg-sky-50 text-sky-900',
    Icon: ArrowUp,
  },
  left: {
    label: 'Turn Left ↩️',
    short: 'Left ↩️',
    colorClass: 'border-violet-300 bg-violet-50 text-violet-900',
    Icon: CornerUpLeft,
  },
  right: {
    label: 'Turn Right ↪️',
    short: 'Right ↪️',
    colorClass: 'border-amber-300 bg-amber-50 text-amber-900',
    Icon: CornerUpRight,
  },
};

const CuteRobotSvg: React.FC<{ dir: Direction; crashed?: boolean }> = ({ dir, crashed }) => (
  <svg
    viewBox="0 0 64 64"
    className="h-9 w-9 sm:h-11 sm:w-11 transition-transform duration-200"
    style={{ transform: `rotate(${DIR_DELTA[dir].deg}deg)` }}
    aria-label={`Robot facing ${DIR_DELTA[dir].label}`}
  >
    {/* Direction arrow indicator above head */}
    <polygon points="32,2 40,12 24,12" fill={crashed ? '#e11d48' : '#4f46e5'} />
    {/* Antenna & body */}
    <rect
      x="14"
      y="16"
      width="36"
      height="36"
      rx="10"
      fill={crashed ? '#fecdd3' : '#6366f1'}
      stroke="#1e1b4b"
      strokeWidth="2.5"
    />
    {/* Screen visor */}
    <rect x="20" y="24" width="24" height="14" rx="5" fill="#ecfeff" />
    {/* Eyes */}
    <circle cx="27" cy="31" r="3" fill={crashed ? '#be123c' : '#0f172a'} />
    <circle cx="37" cy="31" r="3" fill={crashed ? '#be123c' : '#0f172a'} />
    {/* Smile / Mouth */}
    <rect x="26" y="43" width="12" height="3.5" rx="1.75" fill="#e0e7ff" />
  </svg>
);

export const CodingGames: React.FC<{ age: ActiveAge }> = ({ age }) => {
  const { progress, recordBrainGymWin, playFx } = useProgress();
  const { stop } = useSpeech();

  const [level, setLevel] = useState<CodingLevelId>('sequencer');
  const puzzle = buildPuzzle(level, age);

  const [blocks, setBlocks] = useState<CodeBlock[]>(puzzle.initialBlocks ?? []);
  const [selectedBugIdx, setSelectedBugIdx] = useState<number | null>(null);
  const [robotPos, setRobotPos] = useState<Coord>(puzzle.start);
  const [robotDir, setRobotDir] = useState<Direction>(puzzle.startDir);
  const [collectedGems, setCollectedGems] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [activeBlockIdx, setActiveBlockIdx] = useState<number | null>(null);
  const [activeLoopPass, setActiveLoopPass] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    kind: 'idle' | 'win' | 'oops';
    message: string;
  }>({ kind: 'idle', message: '' });

  const timerRef = useRef<number | null>(null);

  const clearRunTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearRunTimer();
      stop();
    };
  }, [stop]);

  const resetBoardFor = (nextLevel: CodingLevelId, nextAge: ActiveAge) => {
    clearRunTimer();
    const p = buildPuzzle(nextLevel, nextAge);
    setBlocks(p.initialBlocks ? p.initialBlocks.map((b) => ({ ...b })) : []);
    setSelectedBugIdx(null);
    setRobotPos(p.start);
    setRobotDir(p.startDir);
    setCollectedGems([]);
    setIsRunning(false);
    setActiveBlockIdx(null);
    setActiveLoopPass(null);
    setFeedback({ kind: 'idle', message: '' });
  };

  useEffect(() => {
    resetBoardFor(level, age);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [age, level]);

  const addActionBlock = (action: BasicAction) => {
    if (isRunning || level === 'debugger') return;
    if (blocks.length >= puzzle.maxBlocks) {
      playFx('error');
      setFeedback({
        kind: 'oops',
        message: `Queue is full (${puzzle.maxBlocks} blocks max). Remove a block or use a Repeat Loop!`,
      });
      return;
    }
    playFx('click');
    setFeedback({ kind: 'idle', message: '' });
    setBlocks((prev) => [...prev, { id: makeBlockId(), kind: 'action', action }]);
  };

  const addRepeatBlock = () => {
    if (isRunning || !puzzle.allowRepeat) return;
    if (blocks.length >= puzzle.maxBlocks) {
      playFx('error');
      setFeedback({
        kind: 'oops',
        message: `Block limit reached (${puzzle.maxBlocks} max)! Tap a block to remove it first.`,
      });
      return;
    }
    playFx('click');
    setFeedback({ kind: 'idle', message: '' });
    setBlocks((prev) => [
      ...prev,
      { id: makeBlockId(), kind: 'repeat', count: age === 8 ? 3 : 4, action: 'forward' },
    ]);
  };

  const updateRepeatBlock = (idx: number, patch: { count?: number; action?: BasicAction }) => {
    if (isRunning) return;
    playFx('click');
    setBlocks((prev) =>
      prev.map((b, i) =>
        i === idx && b.kind === 'repeat' ? { ...b, ...patch } : b
      )
    );
  };

  const swapBugBlock = (idx: number, newAction: BasicAction) => {
    if (isRunning) return;
    playFx('click');
    setBlocks((prev) =>
      prev.map((b, i) =>
        i === idx && b.kind === 'action' ? { ...b, action: newAction } : b
      )
    );
    setSelectedBugIdx(null);
    setRobotPos(puzzle.start);
    setRobotDir(puzzle.startDir);
    setFeedback({ kind: 'idle', message: 'Block updated! Press Run Code to test your fix.' });
  };

  const removeBlock = (idx: number) => {
    if (isRunning || level === 'debugger') return;
    playFx('click');
    setBlocks((prev) => prev.filter((_, i) => i !== idx));
  };

  const runCode = () => {
    if (isRunning) return;
    if (blocks.length === 0) {
      playFx('error');
      setFeedback({ kind: 'oops', message: 'Add at least one command block first!' });
      return;
    }

    clearRunTimer();
    setSelectedBugIdx(null);
    setRobotPos(puzzle.start);
    setRobotDir(puzzle.startDir);
    setCollectedGems([]);
    setIsRunning(true);
    setFeedback({ kind: 'idle', message: '' });

    const steps: ExpandedStep[] = [];
    blocks.forEach((b, blockIndex) => {
      if (b.kind === 'action') {
        steps.push({ blockIndex, action: b.action });
      } else {
        for (let p = 1; p <= b.count; p += 1) {
          steps.push({
            blockIndex,
            action: b.action,
            passIndex: p,
            passTotal: b.count,
          });
        }
      }
    });

    let curPos: Coord = { ...puzzle.start };
    let curDir: Direction = puzzle.startDir;
    const gemsCollected = new Set<string>();
    let stepCursor = 0;

    const tick = () => {
      if (stepCursor >= steps.length) {
        setIsRunning(false);
        setActiveBlockIdx(null);
        setActiveLoopPass(null);

        if (puzzle.goal && sameCoord(curPos, puzzle.goal)) {
          recordBrainGymWin(age, 'visual-coding', `${level}`, 1);
          setFeedback({
            kind: 'win',
            message: 'Awesome coding! Robo reached the Battery! +1 ★ earned!',
          });
        } else if (puzzle.gems && gemsCollected.size === puzzle.gems.length) {
          recordBrainGymWin(age, 'visual-coding', `${level}`, 1);
          setFeedback({
            kind: 'win',
            message: `Super loop! Robo collected all ${puzzle.gems.length} Gems in ${blocks.length} blocks! +1 ★ earned!`,
          });
        } else {
          playFx('error');
          setFeedback({
            kind: 'oops',
            message:
              level === 'loops'
                ? `Collected ${gemsCollected.size} of ${puzzle.gems?.length ?? 0} gems. Adjust your loop count or turns and try again!`
                : 'Almost! Robo stopped before reaching the Battery. Adjust your blocks and run again!',
          });
        }
        return;
      }

      const step = steps[stepCursor];
      setActiveBlockIdx(step.blockIndex);
      setActiveLoopPass(
        step.passIndex && step.passTotal ? `Pass ${step.passIndex} of ${step.passTotal}` : null
      );

      if (step.action === 'left') {
        curDir = turnLeft(curDir);
        setRobotDir(curDir);
      } else if (step.action === 'right') {
        curDir = turnRight(curDir);
        setRobotDir(curDir);
      } else {
        const delta = DIR_DELTA[curDir];
        const next: Coord = { r: curPos.r + delta.dr, c: curPos.c + delta.dc };

        if (next.r < 0 || next.r > 4 || next.c < 0 || next.c > 4) {
          setIsRunning(false);
          setActiveBlockIdx(null);
          setActiveLoopPass(null);
          playFx('error');
          setFeedback({
            kind: 'oops',
            message: `Oops! Robo bumped the grid edge on Block #${step.blockIndex + 1}.`,
          });
          return;
        }
        if (puzzle.rocks.some((rk) => sameCoord(rk, next))) {
          setRobotPos(next);
          setIsRunning(false);
          setActiveBlockIdx(null);
          setActiveLoopPass(null);
          playFx('error');
          setFeedback({
            kind: 'oops',
            message: `Bonk! Robo hit a Rock on Block #${step.blockIndex + 1}. Spot that block and adjust!`,
          });
          return;
        }
        if (puzzle.puddles.some((pd) => sameCoord(pd, next))) {
          setRobotPos(next);
          setIsRunning(false);
          setActiveBlockIdx(null);
          setActiveLoopPass(null);
          playFx('error');
          setFeedback({
            kind: 'oops',
            message: `Splash! Robo stepped in a Puddle on Block #${step.blockIndex + 1}.`,
          });
          return;
        }

        curPos = next;
        setRobotPos(curPos);

        if (puzzle.gems?.some((g) => sameCoord(g, curPos))) {
          const gKey = `${curPos.r},${curPos.c}`;
          if (!gemsCollected.has(gKey)) {
            gemsCollected.add(gKey);
            setCollectedGems(Array.from(gemsCollected));
            playFx('click');
          }
        }
      }

      stepCursor += 1;
      timerRef.current = window.setTimeout(tick, 410);
    };

    timerRef.current = window.setTimeout(tick, 240);
  };

  const levelTabs: { id: CodingLevelId; label: string; shortTag: string }[] = [
    { id: 'sequencer', label: 'Level 1: Robo-Path Sequencer', shortTag: 'Sequences' },
    { id: 'loops', label: 'Level 2: Loop-a-Lot Collector', shortTag: 'Loops' },
    { id: 'debugger', label: 'Level 3: Bug Detective', shortTag: 'Debugging' },
  ];

  return (
    <div className="space-y-6">
      {/* Short 3-bullet "How Coders Think" Mini-Guide */}
      <section className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-extrabold text-violet-950">How Coders Think</h3>
          <ReadAloudButton
            speechId={`coding-guide-${age}`}
            text="How Coders Think. Sequence: Put command blocks in exact order from first to last. Loops: Wrap repeating moves inside a Repeat block to save steps. Debugging: Test broken code, spot the wrong block, and swap it to fix the path."
          />
        </div>
        <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3 text-sm text-slate-800">
          <li className="rounded-xl bg-white/90 border border-violet-100 p-3">
            <strong className="text-violet-800">1. Sequence:</strong> Snap moves in exact step-by-step order.
          </li>
          <li className="rounded-xl bg-white/90 border border-violet-100 p-3">
            <strong className="text-violet-800">2. Loops:</strong> Use Repeat blocks for straight repeating rows.
          </li>
          <li className="rounded-xl bg-white/90 border border-violet-100 p-3">
            <strong className="text-violet-800">3. Debugging:</strong> Find and fix the broken bug block!
          </li>
        </ul>
      </section>

      {/* Level Switcher */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 rounded-2xl bg-slate-100 p-1.5">
        {levelTabs.map((tab) => {
          const isCurrent = level === tab.id;
          const isSolved = Boolean(progress.brainGymSolved[`${age}:visual-coding:${tab.id}`]);
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                stop();
                playFx('click');
                setLevel(tab.id);
              }}
              className={`flex items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-left text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-white text-violet-800 shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <span className="truncate">{tab.label}</span>
              {isSolved ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              ) : (
                <span className="text-[11px] font-semibold text-slate-400 shrink-0">
                  {tab.shortTag}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Coding Arena */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex-1 min-w-[230px]">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-extrabold text-slate-900">{puzzle.title}</h3>
              <ReadAloudButton
                speechId={`coding-level-${level}-${age}`}
                text={`${puzzle.title}. ${puzzle.subtitle}`}
              />
            </div>
            <p className="mt-1 text-sm text-slate-600">{puzzle.subtitle}</p>
          </div>
          <div className="flex items-center gap-3 text-sm font-bold text-slate-700 tabular-nums">
            <span>
              Blocks: {blocks.length} / {puzzle.maxBlocks}
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: 5x5 Robot Grid */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="grid grid-cols-5 gap-1.5 rounded-2xl border-2 border-slate-300 bg-slate-100 p-2.5 shadow-inner w-full max-w-[360px]">
              {Array.from({ length: 25 }, (_, idx) => {
                const r = Math.floor(idx / 5);
                const c = idx % 5;
                const coord = { r, c };
                const isRobot = sameCoord(robotPos, coord);
                const isGoal = puzzle.goal && sameCoord(puzzle.goal, coord);
                const isRock = puzzle.rocks.some((rk) => sameCoord(rk, coord));
                const isPuddle = puzzle.puddles.some((pd) => sameCoord(pd, coord));
                const isGem = puzzle.gems?.some((g) => sameCoord(g, coord));
                const gemPicked = collectedGems.includes(`${r},${c}`);

                let cellBg = 'bg-white border-slate-200';
                if (isRock) cellBg = 'bg-stone-200 border-stone-300';
                else if (isPuddle) cellBg = 'bg-sky-100 border-sky-300';
                else if (isGoal) cellBg = 'bg-amber-50 border-amber-300';

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`aspect-square rounded-xl border-2 flex items-center justify-center relative select-none ${cellBg}`}
                  >
                    {isRock && (
                      <span className="text-xl sm:text-2xl" role="img" aria-label="Rock obstacle">
                        🪨
                      </span>
                    )}
                    {isPuddle && (
                      <span className="text-xl sm:text-2xl" role="img" aria-label="Water puddle obstacle">
                        💧
                      </span>
                    )}
                    {isGoal && !isRobot && (
                      <span className="text-xl sm:text-2xl animate-bounce" role="img" aria-label="Battery goal">
                        🔋
                      </span>
                    )}
                    {isGem && !gemPicked && !isRobot && (
                      <span className="text-xl sm:text-2xl" role="img" aria-label="Gem">
                        💎
                      </span>
                    )}
                    {isGem && gemPicked && !isRobot && (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    )}
                    {isRobot && (
                      <CuteRobotSvg
                        dir={robotDir}
                        crashed={feedback.kind === 'oops' && (isRock || isPuddle)}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600">
              <span>Facing: <strong className="text-slate-900">{DIR_DELTA[robotDir].label}</strong></span>
              <span aria-hidden="true">·</span>
              <span>🪨 Rock</span>
              <span>💧 Puddle</span>
              <span>{puzzle.goal ? '🔋 Goal' : '💎 Collect Gems'}</span>
            </div>
          </div>

          {/* Right: Visual Block Palette + Sequence Queue */}
          <div className="lg:col-span-6 space-y-4">
            {/* Command Palette (for Sequencer & Loops) */}
            {level !== 'debugger' ? (
              <div>
                <div className="text-xs font-bold text-slate-600 mb-2">
                  Tap Command Blocks to Add:
                </div>
                <div className="flex flex-wrap gap-2">
                  {(['forward', 'left', 'right'] as BasicAction[]).map((act) => {
                    const meta = ACTION_META[act];
                    return (
                      <button
                        key={act}
                        type="button"
                        disabled={isRunning}
                        onClick={() => addActionBlock(act)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2.5 text-sm font-extrabold transition-transform active:scale-95 disabled:opacity-50 cursor-pointer ${meta.colorClass}`}
                      >
                        {meta.label}
                      </button>
                    );
                  })}

                  {puzzle.allowRepeat && (
                    <button
                      type="button"
                      disabled={isRunning}
                      onClick={addRepeatBlock}
                      className="inline-flex items-center gap-1.5 rounded-xl border-2 border-emerald-400 bg-emerald-50 px-3.5 py-2.5 text-sm font-extrabold text-emerald-900 transition-transform active:scale-95 disabled:opacity-50 cursor-pointer"
                    >
                      <Repeat className="h-4 w-4" />
                      Repeat [X] Times 🔁
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-950">
                <div className="flex items-center gap-2 font-extrabold">
                  <Bug className="h-4 w-4 text-amber-700" />
                  <span>Detective Clue: {puzzle.bugHint}</span>
                </div>
                <p className="mt-1 text-xs text-amber-900">
                  Press Run Code to watch where Robo goes wrong, then tap any block below to swap it!
                </p>
              </div>
            )}

            {/* Program Sequence Queue */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-extrabold text-slate-700">
                  Your Code Sequence ({blocks.length} {blocks.length === 1 ? 'block' : 'blocks'})
                </span>
                {activeLoopPass && (
                  <span className="text-xs font-extrabold text-emerald-700 tabular-nums">
                    {activeLoopPass}
                  </span>
                )}
              </div>

              {blocks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white py-6 text-center text-sm font-medium text-slate-500">
                  Tap the colored blocks above to start building Robo’s code!
                </div>
              ) : (
                <div className="space-y-2">
                  {blocks.map((block, idx) => {
                    const isActiveExec = activeBlockIdx === idx;
                    const isBugSelected = selectedBugIdx === idx;

                    if (block.kind === 'repeat') {
                      return (
                        <div
                          key={block.id}
                          className={`rounded-xl border-2 p-3 transition-all ${
                            isActiveExec
                              ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-300 scale-[1.01]'
                              : 'border-emerald-300 bg-emerald-50/80'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-extrabold text-emerald-950">
                              <span className="font-mono text-emerald-700">#{idx + 1}</span>
                              <Repeat className="h-4 w-4 text-emerald-700" />
                              <span>Repeat</span>
                              <select
                                aria-label="Repeat count"
                                disabled={isRunning}
                                value={block.count}
                                onChange={(e) =>
                                  updateRepeatBlock(idx, { count: Number(e.target.value) })
                                }
                                className="rounded-lg border border-emerald-400 bg-white px-2 py-1 text-sm font-extrabold text-slate-900 cursor-pointer"
                              >
                                {[2, 3, 4, 5].map((n) => (
                                  <option key={n} value={n}>
                                    {n} times
                                  </option>
                                ))}
                              </select>
                              <select
                                aria-label="Repeated action"
                                disabled={isRunning}
                                value={block.action}
                                onChange={(e) =>
                                  updateRepeatBlock(idx, { action: e.target.value as BasicAction })
                                }
                                className="rounded-lg border border-emerald-400 bg-white px-2 py-1 text-sm font-extrabold text-slate-900 cursor-pointer"
                              >
                                <option value="forward">Move Forward ⬆️</option>
                                <option value="left">Turn Left ↩️</option>
                                <option value="right">Turn Right ↪️</option>
                              </select>
                            </div>
                            <button
                              type="button"
                              disabled={isRunning}
                              onClick={() => removeBlock(idx)}
                              aria-label={`Remove block ${idx + 1}`}
                              className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      );
                    }

                    const meta = ACTION_META[block.action];
                    return (
                      <div key={block.id} className="space-y-1.5">
                        <button
                          type="button"
                          disabled={isRunning}
                          onClick={() => {
                            if (level === 'debugger') {
                              playFx('click');
                              setSelectedBugIdx(isBugSelected ? null : idx);
                            } else {
                              removeBlock(idx);
                            }
                          }}
                          className={`w-full flex items-center justify-between gap-3 rounded-xl border-2 px-3.5 py-2.5 text-sm font-extrabold transition-all cursor-pointer ${
                            isActiveExec
                              ? 'border-indigo-600 bg-indigo-600 text-white ring-2 ring-indigo-300 scale-[1.02]'
                              : isBugSelected
                              ? 'border-amber-500 bg-amber-100 text-amber-950 ring-2 ring-amber-300'
                              : `${meta.colorClass} hover:brightness-95`
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs opacity-75">#{idx + 1}</span>
                            <span>{meta.label}</span>
                          </div>
                          <span className="text-xs font-semibold opacity-80">
                            {level === 'debugger' ? 'Tap to fix' : 'Tap to remove'}
                          </span>
                        </button>

                        {level === 'debugger' && isBugSelected && (
                          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 p-2.5">
                            <span className="text-xs font-bold text-amber-950">Swap #{idx + 1} to:</span>
                            {(['forward', 'left', 'right'] as BasicAction[]).map((cand) => (
                              <button
                                key={cand}
                                type="button"
                                onClick={() => swapBugBlock(idx, cand)}
                                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-900 hover:bg-indigo-600 hover:text-white cursor-pointer"
                              >
                                {ACTION_META[cand].short}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Feedback Banner */}
            {feedback.message && (
              <div
                className={`rounded-xl border p-3.5 text-sm font-bold flex items-center gap-2 ${
                  feedback.kind === 'win'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                    : feedback.kind === 'oops'
                    ? 'border-rose-300 bg-rose-50 text-rose-950'
                    : 'border-indigo-200 bg-indigo-50 text-indigo-950'
                }`}
              >
                {feedback.kind === 'win' && <Star className="h-5 w-5 fill-amber-400 text-amber-500 shrink-0" />}
                <span>{feedback.message}</span>
              </div>
            )}

            {/* Action Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={isRunning}
                onClick={runCode}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 fill-current" />
                {isRunning ? 'Running...' : 'Run Code ▶️'}
              </button>

              <button
                type="button"
                onClick={() => {
                  playFx('click');
                  resetBoardFor(level, age);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" />
                {level === 'debugger' ? 'Reset Broken Code' : 'Clear & Reset'}
              </button>

              {feedback.kind === 'win' && level !== 'debugger' && (
                <button
                  type="button"
                  onClick={() =>
                    setLevel(level === 'sequencer' ? 'loops' : 'debugger')
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-indigo-700 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Next Coding Level →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
