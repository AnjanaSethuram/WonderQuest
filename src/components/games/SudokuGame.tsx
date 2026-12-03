import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eraser,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { useSpeech } from '../../context/SpeechContext';
import type { ActiveAge } from '../../types/curriculum';
import { ReadAloudButton } from '../ReadAloudButton';

type GridSize = 4 | 6;
type SymbolTheme = 'pictures' | 'numbers';

interface GeneratedSudoku {
  size: GridSize;
  boxRows: number;
  boxCols: number;
  solution: number[][];
  givens: boolean[][];
  board: (number | null)[][];
}

const PICTURE_SYMBOLS: Record<number, { emoji: string; name: string; colorClass: string }> = {
  1: { emoji: '🚀', name: 'Rocket', colorClass: 'text-indigo-700' },
  2: { emoji: '🪐', name: 'Planet', colorClass: 'text-amber-700' },
  3: { emoji: '⭐', name: 'Star', colorClass: 'text-yellow-600' },
  4: { emoji: '🌙', name: 'Moon', colorClass: 'text-sky-700' },
};

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function generateSudokuPuzzle(size: GridSize, age: ActiveAge): GeneratedSudoku {
  const base4 = [
    [1, 2, 3, 4],
    [3, 4, 1, 2],
    [2, 1, 4, 3],
    [4, 3, 2, 1],
  ];

  const base6 = [
    [1, 2, 3, 4, 5, 6],
    [4, 5, 6, 1, 2, 3],
    [2, 3, 1, 5, 6, 4],
    [5, 6, 4, 2, 3, 1],
    [3, 1, 2, 6, 4, 5],
    [6, 4, 5, 3, 1, 2],
  ];

  const boxRows = 2;
  const boxCols = size === 4 ? 2 : 3;
  const base = size === 4 ? base4 : base6;

  // Permute digits
  const digits = shuffleArray(Array.from({ length: size }, (_, i) => i + 1));
  const mapDigit = (v: number) => digits[v - 1];

  // Shuffle bands of rows and rows within each band
  const bandCount = size / boxRows;
  const bandOrder = shuffleArray(Array.from({ length: bandCount }, (_, i) => i));
  const rowOrder: number[] = [];
  for (const b of bandOrder) {
    const rowsInBand = shuffleArray(
      Array.from({ length: boxRows }, (_, i) => b * boxRows + i)
    );
    rowOrder.push(...rowsInBand);
  }

  // Shuffle stacks of cols and cols within each stack
  const stackCount = size / boxCols;
  const stackOrder = shuffleArray(Array.from({ length: stackCount }, (_, i) => i));
  const colOrder: number[] = [];
  for (const s of stackOrder) {
    const colsInStack = shuffleArray(
      Array.from({ length: boxCols }, (_, i) => s * boxCols + i)
    );
    colOrder.push(...colsInStack);
  }

  const solution: number[][] = rowOrder.map((rIdx) =>
    colOrder.map((cIdx) => mapDigit(base[rIdx][cIdx]))
  );

  const blanksToMake = size === 4 ? 8 : age === 8 ? 19 : 15;
  const allPositions = shuffleArray(
    Array.from({ length: size * size }, (_, idx) => ({
      r: Math.floor(idx / size),
      c: idx % size,
    }))
  );

  const givens = Array.from({ length: size }, () => Array(size).fill(true));
  for (let i = 0; i < blanksToMake; i += 1) {
    const pos = allPositions[i];
    givens[pos.r][pos.c] = false;
  }

  const board = solution.map((row, r) =>
    row.map((val, c) => (givens[r][c] ? val : null))
  );

  return { size, boxRows, boxCols, solution, givens, board };
}

function findConflicts(
  board: (number | null)[][],
  size: GridSize,
  boxRows: number,
  boxCols: number
): { conflictSet: Set<string>; reason: string | null } {
  const conflictSet = new Set<string>();
  let reason: string | null = null;

  // Check rows
  for (let r = 0; r < size; r += 1) {
    const seen = new Map<number, number[]>();
    for (let c = 0; c < size; c += 1) {
      const val = board[r][c];
      if (val !== null) {
        const arr = seen.get(val) ?? [];
        arr.push(c);
        seen.set(val, arr);
      }
    }
    seen.forEach((cols, val) => {
      if (cols.length > 1) {
        cols.forEach((c) => conflictSet.add(`${r},${c}`));
        if (!reason) reason = `Duplicate item (${val}) found in Row ${r + 1}.`;
      }
    });
  }

  // Check cols
  for (let c = 0; c < size; c += 1) {
    const seen = new Map<number, number[]>();
    for (let r = 0; r < size; r += 1) {
      const val = board[r][c];
      if (val !== null) {
        const arr = seen.get(val) ?? [];
        arr.push(r);
        seen.set(val, arr);
      }
    }
    seen.forEach((rows, val) => {
      if (rows.length > 1) {
        rows.forEach((r) => conflictSet.add(`${r},${c}`));
        if (!reason) reason = `Duplicate item (${val}) found in Column ${c + 1}.`;
      }
    });
  }

  // Check boxes
  for (let br = 0; br < size; br += boxRows) {
    for (let bc = 0; bc < size; bc += boxCols) {
      const seen = new Map<number, [number, number][]>();
      for (let dr = 0; dr < boxRows; dr += 1) {
        for (let dc = 0; dc < boxCols; dc += 1) {
          const r = br + dr;
          const c = bc + dc;
          const val = board[r][c];
          if (val !== null) {
            const arr = seen.get(val) ?? [];
            arr.push([r, c]);
            seen.set(val, arr);
          }
        }
      }
      seen.forEach((cells, val) => {
        if (cells.length > 1) {
          cells.forEach(([r, c]) => conflictSet.add(`${r},${c}`));
          if (!reason) reason = `Duplicate item (${val}) inside the same bold box.`;
        }
      });
    }
  }

  return { conflictSet, reason };
}

export const SudokuGame: React.FC<{ age: ActiveAge }> = ({ age }) => {
  const { recordBrainGymWin, playFx } = useProgress();
  const { stop } = useSpeech();

  const defaultSize: GridSize = age === 6 ? 4 : 6;
  const [gridSize, setGridSize] = useState<GridSize>(defaultSize);
  const [symbolTheme, setSymbolTheme] = useState<SymbolTheme>(
    age === 6 ? 'pictures' : 'numbers'
  );
  const [puzzle, setPuzzle] = useState<GeneratedSudoku>(() =>
    generateSudokuPuzzle(defaultSize, age)
  );
  const [board, setBoard] = useState<(number | null)[][]>(() => puzzle.board);
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number } | null>(null);
  const [hintedCell, setHintedCell] = useState<string | null>(null);
  const [autoCheck, setAutoCheck] = useState(true);
  const [solved, setSolved] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const startNewPuzzle = (targetSize: GridSize, targetAge: ActiveAge) => {
    const next = generateSudokuPuzzle(targetSize, targetAge);
    setPuzzle(next);
    setBoard(next.board.map((row) => [...row]));
    setSelectedCell(null);
    setHintedCell(null);
    setSolved(false);
    setStatusMessage('');
  };

  useEffect(() => {
    const nextSize: GridSize = age === 6 ? 4 : 6;
    setGridSize(nextSize);
    setSymbolTheme(age === 6 ? 'pictures' : 'numbers');
    startNewPuzzle(nextSize, age);
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [age]);

  const { conflictSet, reason } = useMemo(
    () => findConflicts(board, puzzle.size, puzzle.boxRows, puzzle.boxCols),
    [board, puzzle.size, puzzle.boxRows, puzzle.boxCols]
  );

  const checkSolvedState = (nextBoard: (number | null)[][]) => {
    const allFilled = nextBoard.every((row) => row.every((cell) => cell !== null));
    if (!allFilled) return;
    const { conflictSet: nextConflicts } = findConflicts(
      nextBoard,
      puzzle.size,
      puzzle.boxRows,
      puzzle.boxCols
    );
    if (nextConflicts.size === 0 && !solved) {
      setSolved(true);
      const starsAward = puzzle.size === 4 ? 1 : 2;
      recordBrainGymWin(age, 'kid-sudoku', `${puzzle.size}x${puzzle.size}`, starsAward);
      setStatusMessage(
        `Fantastic logic! You solved the ${puzzle.size}x${puzzle.size} Sudoku! +${starsAward} ★ earned!`
      );
    }
  };

  const handlePlaceValue = (val: number | null) => {
    if (solved || !selectedCell) return;
    const { r, c } = selectedCell;
    if (puzzle.givens[r][c]) return;

    playFx('click');
    const nextBoard = board.map((row, ri) =>
      row.map((cell, ci) => (ri === r && ci === c ? val : cell))
    );
    setBoard(nextBoard);
    setHintedCell(null);
    setStatusMessage('');
    checkSolvedState(nextBoard);
  };

  const handleHint = () => {
    if (solved) return;

    // Prefer selected empty/wrong cell, otherwise find first empty or conflicting cell
    let target: { r: number; c: number } | null = null;
    if (
      selectedCell &&
      !puzzle.givens[selectedCell.r][selectedCell.c] &&
      board[selectedCell.r][selectedCell.c] !== puzzle.solution[selectedCell.r][selectedCell.c]
    ) {
      target = selectedCell;
    } else {
      for (let r = 0; r < puzzle.size && !target; r += 1) {
        for (let c = 0; c < puzzle.size && !target; c += 1) {
          if (!puzzle.givens[r][c] && board[r][c] !== puzzle.solution[r][c]) {
            target = { r, c };
          }
        }
      }
    }

    if (!target) return;
    playFx('success');
    const correctVal = puzzle.solution[target.r][target.c];
    const nextBoard = board.map((row, ri) =>
      row.map((cell, ci) => (ri === target!.r && ci === target!.c ? correctVal : cell))
    );
    setBoard(nextBoard);
    setSelectedCell(target);
    setHintedCell(`${target.r},${target.c}`);
    setStatusMessage(
      `Hint placed at Row ${target.r + 1}, Column ${target.c + 1}!`
    );
    checkSolvedState(nextBoard);
  };

  const renderCellContent = (val: number | null) => {
    if (val === null) return null;
    if (gridSize === 4 && symbolTheme === 'pictures') {
      const sym = PICTURE_SYMBOLS[val];
      return (
        <span className="text-2xl sm:text-3xl leading-none" role="img" aria-label={sym.name}>
          {sym.emoji}
        </span>
      );
    }
    return <span className="font-display text-xl sm:text-2xl font-extrabold">{val}</span>;
  };

  const filledCount = board.flat().filter((v) => v !== null).length;
  const totalCells = puzzle.size * puzzle.size;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
        {/* Header & Mode Controls */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex-1 min-w-[230px]">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-extrabold text-slate-900">
                {gridSize === 4 ? '4x4 Starter Sudoku' : '6x6 Junior Sudoku'}
              </h3>
              <ReadAloudButton
                speechId={`sudoku-help-${gridSize}-${age}`}
                text={
                  gridSize === 4
                    ? 'Tap an empty square, then tap a rocket, planet, star, moon, or number below so every row, column, and 2 by 2 box has zero repeats.'
                    : 'Tap an empty square, then tap a number from 1 to 6 below so every row, column, and 2 by 3 box has numbers 1 through 6 with no repeats.'
                }
              />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Tap an empty square, then tap a button below the grid. Zero repeats in any row, column, or bold box!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Board Size Selector */}
            <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
              {([4, 6] as GridSize[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => {
                    playFx('click');
                    setGridSize(sz);
                    if (sz === 6) setSymbolTheme('numbers');
                    startNewPuzzle(sz, age);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                    gridSize === sz
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {sz}x{sz}
                </button>
              ))}
            </div>

            {/* Picture vs Numbers toggle for 4x4 */}
            {gridSize === 4 && (
              <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => {
                    playFx('click');
                    setSymbolTheme('pictures');
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                    symbolTheme === 'pictures'
                      ? 'bg-white text-violet-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Pictures 🚀
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playFx('click');
                    setSymbolTheme('numbers');
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                    symbolTheme === 'numbers'
                      ? 'bg-white text-violet-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Numbers 1–4
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Toolbar Row: Auto-Check, Hint, New Puzzle */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-bold text-slate-600 tabular-nums">
            Progress: {filledCount} / {totalCells} squares filled
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setAutoCheck((prev) => !prev);
              }}
              aria-pressed={autoCheck}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                autoCheck
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Auto-Check: {autoCheck ? 'On' : 'Off'}
            </button>

            <button
              type="button"
              disabled={solved}
              onClick={handleHint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-extrabold text-amber-900 hover:bg-amber-100 disabled:opacity-50 transition-colors cursor-pointer"
            >
              <Lightbulb className="h-4 w-4 text-amber-600" />
              Hint 💡
            </button>

            <button
              type="button"
              onClick={() => {
                playFx('click');
                startNewPuzzle(gridSize, age);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-extrabold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              New Puzzle 🔄
            </button>
          </div>
        </div>

        {/* Sudoku Grid */}
        <div className="mt-6 flex flex-col items-center">
          <div
            style={{
              gridTemplateColumns: `repeat(${puzzle.size}, minmax(0, 1fr))`,
            }}
            className={`grid border-4 border-slate-900 bg-slate-900 gap-px rounded-2xl overflow-hidden shadow-sm ${
              gridSize === 4 ? 'w-full max-w-[340px]' : 'w-full max-w-[430px]'
            }`}
          >
            {board.map((row, r) =>
              row.map((val, c) => {
                const isGiven = puzzle.givens[r][c];
                const isSelected = selectedCell?.r === r && selectedCell?.c === c;
                const isConflict = autoCheck && conflictSet.has(`${r},${c}`);
                const isHint = hintedCell === `${r},${c}`;

                const thickRight =
                  (c + 1) % puzzle.boxCols === 0 && c + 1 < puzzle.size
                    ? 'border-r-[3px] border-r-slate-900'
                    : '';
                const thickBottom =
                  (r + 1) % puzzle.boxRows === 0 && r + 1 < puzzle.size
                    ? 'border-b-[3px] border-b-slate-900'
                    : '';

                let bgCls = isGiven ? 'bg-slate-100 text-slate-900' : 'bg-white text-indigo-700';
                if (isConflict) {
                  bgCls = 'bg-rose-100 text-rose-800';
                } else if (isHint) {
                  bgCls = 'bg-emerald-100 text-emerald-900';
                } else if (isSelected) {
                  bgCls = 'bg-indigo-100 text-indigo-900';
                }

                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => {
                      playFx('click');
                      setSelectedCell({ r, c });
                    }}
                    aria-label={`Row ${r + 1} Column ${c + 1}${isGiven ? ' (fixed clue)' : ''}`}
                    className={`aspect-square flex items-center justify-center transition-colors select-none cursor-pointer relative ${bgCls} ${thickRight} ${thickBottom} ${
                      isSelected ? 'ring-3 ring-inset ring-indigo-600 z-10' : ''
                    }`}
                  >
                    {renderCellContent(val)}
                  </button>
                );
              })
            )}
          </div>

          {/* Gentle Auto-Check Conflict Explanation */}
          {autoCheck && reason && !solved && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-900">
              <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
              <span>{reason}</span>
            </div>
          )}

          {/* Status / Win Message */}
          {statusMessage && (
            <div
              className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-extrabold ${
                solved
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                  : 'border-indigo-200 bg-indigo-50 text-indigo-950'
              }`}
            >
              {solved ? (
                <Star className="h-5 w-5 fill-amber-400 text-amber-500 shrink-0" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
              )}
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Large Touch-Friendly Input Pad Below Grid */}
          <div className="mt-6 w-full max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-center text-xs font-bold text-slate-600 mb-3">
              {selectedCell
                ? puzzle.givens[selectedCell.r][selectedCell.c]
                  ? `Row ${selectedCell.r + 1}, Col ${selectedCell.c + 1} is a locked clue — tap a white square!`
                  : `Selected Row ${selectedCell.r + 1}, Col ${selectedCell.c + 1} — tap a value to fill:`
                : 'Tap any white empty square on the board above first!'}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {Array.from({ length: gridSize }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  disabled={
                    solved ||
                    !selectedCell ||
                    puzzle.givens[selectedCell.r][selectedCell.c]
                  }
                  onClick={() => handlePlaceValue(num)}
                  className="h-13 min-w-[54px] px-3 rounded-xl border-2 border-indigo-200 bg-white font-display text-xl font-extrabold text-slate-900 hover:border-indigo-500 hover:bg-indigo-50 active:scale-95 disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  {gridSize === 4 && symbolTheme === 'pictures' ? (
                    <>
                      <span className="text-2xl">{PICTURE_SYMBOLS[num].emoji}</span>
                    </>
                  ) : (
                    <span>{num}</span>
                  )}
                </button>
              ))}

              <button
                type="button"
                disabled={
                  solved ||
                  !selectedCell ||
                  puzzle.givens[selectedCell.r][selectedCell.c]
                }
                onClick={() => handlePlaceValue(null)}
                className="h-13 px-4 rounded-xl border-2 border-slate-300 bg-white text-xs font-extrabold text-slate-700 hover:border-rose-400 hover:bg-rose-50 hover:text-rose-800 disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <Eraser className="h-4 w-4" />
                Erase
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
