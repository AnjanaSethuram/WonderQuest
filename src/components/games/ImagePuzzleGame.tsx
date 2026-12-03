import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, RefreshCw, Shuffle, Star } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { useSpeech } from '../../context/SpeechContext';
import type { ActiveAge } from '../../types/curriculum';
import { ReadAloudButton } from '../ReadAloudButton';
import { PUZZLE_SCENES, type PuzzleSceneId, SceneArtwork } from './PuzzleScenes';

type PuzzleMode = 'swap' | 'sliding';

function createSwapTiles(count: number): number[] {
  const solved = Array.from({ length: count }, (_, i) => i);
  const arr = [...solved];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Guarantee not starting already solved
  if (arr.every((v, idx) => v === idx)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

function createSolvableSlidingBoard(): (number | null)[] {
  // 3x3 sliding board: slots 0..7 are tiles, index 8 is null empty space when solved
  const board: (number | null)[] = [0, 1, 2, 3, 4, 5, 6, 7, null];
  let emptyIdx = 8;
  let prevIdx = -1;

  for (let step = 0; step < 70; step += 1) {
    const er = Math.floor(emptyIdx / 3);
    const ec = emptyIdx % 3;
    const neighbors: number[] = [];
    if (er > 0) neighbors.push(emptyIdx - 3);
    if (er < 2) neighbors.push(emptyIdx + 3);
    if (ec > 0) neighbors.push(emptyIdx - 1);
    if (ec < 2) neighbors.push(emptyIdx + 1);

    const choices = neighbors.filter((n) => n !== prevIdx);
    const pick = choices[Math.floor(Math.random() * choices.length)];
    [board[emptyIdx], board[pick]] = [board[pick], board[emptyIdx]];
    prevIdx = emptyIdx;
    emptyIdx = pick;
  }

  // Ensure it did not randomly return to solved order
  const isAlreadySolved = board.every((v, idx) =>
    idx === 8 ? v === null : v === idx
  );
  if (isAlreadySolved) {
    [board[7], board[8]] = [board[8], board[7]];
  }
  return board;
}

const PuzzleTileSvg: React.FC<{
  sceneId: PuzzleSceneId;
  tileIndex: number;
  gridN: number;
}> = ({ sceneId, tileIndex, gridN }) => {
  const size = 360 / gridN;
  const origR = Math.floor(tileIndex / gridN);
  const origC = tileIndex % gridN;
  const vx = origC * size;
  const vy = origR * size;

  return (
    <svg
      viewBox={`${vx} ${vy} ${size} ${size}`}
      className="h-full w-full block select-none pointer-events-none"
    >
      <SceneArtwork sceneId={sceneId} />
    </svg>
  );
};

export const ImagePuzzleGame: React.FC<{ age: ActiveAge }> = ({ age }) => {
  const { progress, recordBrainGymWin, playFx } = useProgress();
  const { stop } = useSpeech();

  const [sceneId, setSceneId] = useState<PuzzleSceneId>('solar-system');
  const [mode, setMode] = useState<PuzzleMode>('swap');

  const swapGridN = age === 6 ? 3 : 4;
  const [swapTiles, setSwapTiles] = useState<number[]>(() =>
    createSwapTiles(swapGridN * swapGridN)
  );
  const [selectedSwapIdx, setSelectedSwapIdx] = useState<number | null>(null);
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const [slidingBoard, setSlidingBoard] = useState<(number | null)[]>(() =>
    createSolvableSlidingBoard()
  );

  const [moves, setMoves] = useState(0);
  const [peekOpen, setPeekOpen] = useState(false);
  const [solved, setSolved] = useState(false);

  const resetPuzzle = (nextMode: PuzzleMode, nextGridN: number) => {
    setMoves(0);
    setSolved(false);
    setSelectedSwapIdx(null);
    setDragIdx(null);
    if (nextMode === 'swap') {
      setSwapTiles(createSwapTiles(nextGridN * nextGridN));
    } else {
      setSlidingBoard(createSolvableSlidingBoard());
    }
  };

  useEffect(() => {
    resetPuzzle(mode, age === 6 ? 3 : 4);
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [age, sceneId, mode]);

  const activeGridN = mode === 'swap' ? swapGridN : 3;

  const completeWin = (earnedStars: number) => {
    setSolved(true);
    recordBrainGymWin(age, 'image-puzzles', `${sceneId}:${mode}`, earnedStars);
  };

  const performSwap = (idxA: number, idxB: number) => {
    if (solved || idxA === idxB) return;
    playFx('click');
    const next = [...swapTiles];
    [next[idxA], next[idxB]] = [next[idxB], next[idxA]];
    setSwapTiles(next);
    setSelectedSwapIdx(null);
    setMoves((m) => m + 1);

    if (next.every((v, i) => v === i)) {
      completeWin(swapGridN === 4 ? 2 : 1);
    }
  };

  const handleSwapTap = (idx: number) => {
    if (solved) return;
    if (selectedSwapIdx === null) {
      playFx('click');
      setSelectedSwapIdx(idx);
      return;
    }
    if (selectedSwapIdx === idx) {
      setSelectedSwapIdx(null);
      return;
    }
    performSwap(selectedSwapIdx, idx);
  };

  const handleSlidingTap = (idx: number) => {
    if (solved) return;
    const emptyIdx = slidingBoard.indexOf(null);
    if (emptyIdx === -1 || idx === emptyIdx) return;

    const r1 = Math.floor(idx / 3);
    const c1 = idx % 3;
    const r2 = Math.floor(emptyIdx / 3);
    const c2 = emptyIdx % 3;

    const isAdjacent = Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
    if (!isAdjacent) {
      playFx('error');
      return;
    }

    playFx('click');
    const next = [...slidingBoard];
    [next[emptyIdx], next[idx]] = [next[idx], next[emptyIdx]];
    setSlidingBoard(next);
    setMoves((m) => m + 1);

    if (next.every((v, i) => (i === 8 ? v === null : v === i))) {
      completeWin(1);
    }
  };

  const currentScene = PUZZLE_SCENES.find((s) => s.id === sceneId) ?? PUZZLE_SCENES[0];
  const emptySlidingIdx = slidingBoard.indexOf(null);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
        {/* Header & Mode Switcher */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex-1 min-w-[230px]">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-extrabold text-slate-900">
                {mode === 'swap'
                  ? `Tile Swap Jigsaw (${swapGridN}x${swapGridN})`
                  : 'Classic Sliding Puzzle (3x3)'}
              </h3>
              <ReadAloudButton
                speechId={`puzzle-help-${mode}-${age}`}
                text={
                  mode === 'swap'
                    ? `Tile Swap Jigsaw. Tap or drag any two picture tiles to swap their spots until the ${currentScene.title} picture clicks together cleanly. Use Peek Picture whenever you need a hint!`
                    : `Classic Sliding Puzzle. Tap any tile right next to the empty space to slide it into place until the ${currentScene.title} picture is complete!`
                }
              />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {mode === 'swap'
                ? 'Tap or drag two tiles to swap them until the full scene connects seamlessly!'
                : 'Tap any tile next to the open slot to slide it into place!'}
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setMode('swap');
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                mode === 'swap'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mode A: Tile Swap ({swapGridN}x{swapGridN})
            </button>
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setMode('sliding');
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                mode === 'sliding'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mode B: Sliding (3x3)
            </button>
          </div>
        </div>

        {/* 4 Scene Chooser Cards */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {PUZZLE_SCENES.map((sc) => {
            const active = sc.id === sceneId;
            const scDone = Boolean(
              progress.brainGymSolved[`${age}:image-puzzles:${sc.id}:${mode}`]
            );
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  playFx('click');
                  setSceneId(sc.id);
                }}
                className={`flex items-center gap-2.5 rounded-xl border-2 p-2.5 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-slate-200 bg-white hover:border-indigo-300'
                }`}
              >
                <svg
                  viewBox="0 0 360 360"
                  className="h-11 w-11 rounded-lg border border-slate-200 shrink-0"
                >
                  <SceneArtwork sceneId={sc.id} />
                </svg>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-900 truncate">
                    {sc.title}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500">
                    {scDone ? '★ Solved' : 'Tap to play'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Toolbar Row: Move Counter, Peek Picture, Scramble */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-extrabold text-slate-800 tabular-nums">
            Scene: {currentScene.title} · Moves: {moves}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setPeekOpen((p) => !p);
              }}
              aria-pressed={peekOpen}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                peekOpen
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
              }`}
            >
              {peekOpen ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {peekOpen ? 'Hide Picture' : 'Peek Picture 👀'}
            </button>

            <button
              type="button"
              onClick={() => {
                playFx('click');
                resetPuzzle(mode, swapGridN);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              {solved ? <RefreshCw className="h-3.5 w-3.5" /> : <Shuffle className="h-3.5 w-3.5" />}
              {solved ? 'Play Again' : 'Scramble Tiles'}
            </button>
          </div>
        </div>

        {/* Puzzle Canvas + Optional Peek Preview */}
        <div className="mt-6 flex flex-col lg:flex-row items-center justify-center gap-8">
          <div className="w-full max-w-[380px]">
            <div
              style={{
                gridTemplateColumns: `repeat(${activeGridN}, minmax(0, 1fr))`,
              }}
              className={`grid rounded-2xl border-4 overflow-hidden shadow-md aspect-square ${
                solved
                  ? 'gap-0 border-emerald-500 bg-emerald-500'
                  : 'gap-1 border-slate-900 bg-slate-900'
              }`}
            >
              {mode === 'swap'
                ? swapTiles.map((tileIndex, slotIdx) => {
                    const isSelected = selectedSwapIdx === slotIdx;
                    return (
                      <button
                        key={slotIdx}
                        type="button"
                        draggable={!solved}
                        onDragStart={() => setDragIdx(slotIdx)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (dragIdx !== null) {
                            performSwap(dragIdx, slotIdx);
                            setDragIdx(null);
                          }
                        }}
                        onClick={() => handleSwapTap(slotIdx)}
                        aria-label={`Tile ${slotIdx + 1}`}
                        className={`relative aspect-square overflow-hidden transition-transform cursor-pointer focus:outline-none ${
                          isSelected
                            ? 'ring-4 ring-inset ring-amber-400 scale-[0.95] z-10'
                            : 'hover:brightness-105'
                        }`}
                      >
                        <PuzzleTileSvg
                          sceneId={sceneId}
                          tileIndex={tileIndex}
                          gridN={swapGridN}
                        />
                      </button>
                    );
                  })
                : slidingBoard.map((tileIndex, slotIdx) => {
                    if (tileIndex === null) {
                      if (solved) {
                        return (
                          <div key={slotIdx} className="aspect-square overflow-hidden">
                            <PuzzleTileSvg sceneId={sceneId} tileIndex={8} gridN={3} />
                          </div>
                        );
                      }
                      return (
                        <div
                          key={slotIdx}
                          aria-label="Empty slot"
                          className="aspect-square bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 select-none"
                        >
                          Open
                        </div>
                      );
                    }

                    const er = Math.floor(emptySlidingIdx / 3);
                    const ec = emptySlidingIdx % 3;
                    const sr = Math.floor(slotIdx / 3);
                    const sc = slotIdx % 3;
                    const canSlide = Math.abs(er - sr) + Math.abs(ec - sc) === 1;

                    return (
                      <button
                        key={slotIdx}
                        type="button"
                        onClick={() => handleSlidingTap(slotIdx)}
                        aria-label={`Sliding tile ${tileIndex + 1}`}
                        className={`relative aspect-square overflow-hidden transition-all cursor-pointer ${
                          canSlide && !solved
                            ? 'ring-2 ring-inset ring-white/80 hover:brightness-105 active:scale-95'
                            : ''
                        }`}
                      >
                        <PuzzleTileSvg sceneId={sceneId} tileIndex={tileIndex} gridN={3} />
                      </button>
                    );
                  })}
            </div>
          </div>

          {/* Reference Peek Picture Box */}
          {peekOpen && (
            <div className="w-full max-w-[260px] rounded-2xl border-2 border-indigo-200 bg-indigo-50/60 p-3.5 text-center">
              <div className="text-xs font-extrabold text-indigo-900 mb-2">
                Completed Reference Picture
              </div>
              <svg
                viewBox="0 0 360 360"
                className="w-full aspect-square rounded-xl border border-indigo-200 bg-white shadow-sm"
              >
                <SceneArtwork sceneId={sceneId} />
              </svg>
            </div>
          )}
        </div>

        {/* Victory Celebration Banner */}
        {solved && (
          <div className="mt-6 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4 text-center">
            <div className="flex items-center justify-center gap-2 text-lg font-extrabold text-emerald-950">
              <Star className="h-6 w-6 fill-amber-400 text-amber-500" />
              <span>
                Puzzle Complete in {moves} Moves! +{mode === 'swap' && swapGridN === 4 ? 2 : 1} ★ Earned!
              </span>
            </div>
            <p className="mt-1 text-sm text-emerald-900">
              Try another WonderQuest scene or switch between Tile Swap and Classic Sliding mode!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
