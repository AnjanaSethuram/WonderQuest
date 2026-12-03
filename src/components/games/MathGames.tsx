import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Coins,
  Flame,
  LockOpen,
  Pizza,
  Rocket,
  Scale,
  Star,
  Swords,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import type { ActiveAge } from '../../types/curriculum';
import { GameShell } from './GameShell';

interface GameProps {
  age: ActiveAge;
  onWin: () => void;
}

/* -------------------------------------------------------------------------- */
/* 1. ROCKET FUEL ADDER (Addition up to 100 / 500 / 1000 with Carry)          */
/* -------------------------------------------------------------------------- */
interface AddSum {
  a: number;
  b: number;
}

const ADD_SUMS: Record<ActiveAge, AddSum[]> = {
  6: [
    { a: 27, b: 15 },
    { a: 38, b: 24 },
    { a: 49, b: 36 },
  ],
  7: [
    { a: 148, b: 126 },
    { a: 267, b: 154 },
    { a: 189, b: 235 },
  ],
  8: [
    { a: 468, b: 375 },
    { a: 589, b: 246 },
    { a: 675, b: 288 },
  ],
};

export const RocketFuelAdderGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const sums = ADD_SUMS[age];
  const [round, setRound] = useState(0);
  const [answerInput, setAnswerInput] = useState('');
  const [carryOnes, setCarryOnes] = useState(false);
  const [carryTens, setCarryTens] = useState(false);
  const [feedback, setFeedback] = useState('Use the Carry switches above Tens/Hundreds if needed, then enter the sum!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setRound(0);
    setAnswerInput('');
    setCarryOnes(false);
    setCarryTens(false);
    setFeedback('Add Ones -> Tens -> Hundreds! Toggle Carry +1 switches to help you track.');
    setStatus('playing');
  }, []);

  const current = sums[round];
  const expected = current.a + current.b;
  const fuelPercent = Math.round((round / sums.length) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(answerInput.trim());
    if (numeric === expected) {
      playFx('success');
      if (round + 1 >= sums.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback(`Fuel tank boosted! ${current.a} + ${current.b} = ${expected}!`);
        setRound((r) => r + 1);
        setAnswerInput('');
        setCarryOnes(false);
        setCarryTens(false);
      }
    } else {
      playFx('error');
      const onesSum = (current.a % 10) + (current.b % 10);
      setFeedback(
        `Check the Ones column first: ${current.a % 10} + ${current.b % 10} = ${onesSum}${
          onesSum >= 10 ? ' (remember to carry 1!)' : ''
        }.`
      );
    }
  };

  return (
    <GameShell
      title="Rocket Fuel Adder"
      instructions="Solve 3 carry-over sums to fill the fuel meter to 100% and launch the rocket!"
      roundLabel={`Booster ${round + 1} of ${sums.length}`}
      scoreValue={`${fuelPercent}% Fuel`}
      status={status}
      winHeadline="3... 2... 1... Blast Off!"
      winSummary="Every carry-over sum was spot-on! Your rocket soared into orbit!"
      onRestart={initGame}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
        <div className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white flex flex-col items-center">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
            <Rocket className="h-4 w-4" />
            <span>Launch Pad Fuel Gauge</span>
          </div>
          <div className="mt-4 h-36 w-12 rounded-full bg-slate-800 p-1.5 flex items-end">
            <div
              style={{ height: `${Math.max(12, fuelPercent)}%` }}
              className="w-full rounded-full bg-gradient-to-t from-orange-500 to-amber-400 transition-all duration-300"
            />
          </div>
          <div className="mt-3 text-lg font-mono font-bold tabular-nums">{fuelPercent}% Fueled</div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="flex justify-center gap-4 text-xs font-semibold mb-2">
            {age >= 7 && (
              <button
                type="button"
                onClick={() => {
                  playFx('click');
                  setCarryTens((v) => !v);
                }}
                className={`rounded-lg border px-2.5 py-1 cursor-pointer ${
                  carryTens ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-300 bg-white text-slate-500'
                }`}
              >
                Carry H: {carryTens ? '+1' : '0'}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setCarryOnes((v) => !v);
              }}
              className={`rounded-lg border px-2.5 py-1 cursor-pointer ${
                carryOnes ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-300 bg-white text-slate-500'
              }`}
            >
              Carry T: {carryOnes ? '+1' : '0'}
            </button>
          </div>

          <div className="mx-auto max-w-[180px] text-right font-mono text-3xl font-bold text-slate-900 tabular-nums space-y-1">
            <div>{current.a}</div>
            <div className="border-b-2 border-slate-800 pb-2">+ {current.b}</div>
          </div>

          <div className="mt-4 flex flex-col items-center gap-3">
            <input
              type="number"
              inputMode="numeric"
              value={answerInput}
              onChange={(e) => setAnswerInput(e.target.value)}
              placeholder="Enter sum..."
              className="w-44 rounded-xl border-2 border-indigo-300 bg-white px-4 py-2.5 text-center font-mono text-2xl font-bold text-slate-900 focus:border-indigo-600 focus:outline-none tabular-nums"
              required
            />
            <button
              type="submit"
              className="w-full max-w-[200px] rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-amber-700 cursor-pointer"
            >
              Add Fuel!
            </button>
          </div>
          <p className="mt-3 text-center text-xs font-medium text-slate-600">{feedback}</p>
        </form>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. TREASURE VAULT UNLOCKER (Subtraction With Borrow)                       */
/* -------------------------------------------------------------------------- */
const SUB_PUZZLES: Record<ActiveAge, { top: number; bottom: number }[]> = {
  6: [
    { top: 43, bottom: 18 },
    { top: 62, bottom: 27 },
    { top: 80, bottom: 35 },
  ],
  7: [
    { top: 342, bottom: 168 },
    { top: 415, bottom: 159 },
    { top: 300, bottom: 146 },
  ],
  8: [
    { top: 724, bottom: 368 },
    { top: 803, bottom: 457 },
    { top: 1000, bottom: 465 },
  ],
};

export const TreasureVaultGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const puzzles = SUB_PUZZLES[age];
  const [round, setRound] = useState(0);
  const [borrowedTen, setBorrowedTen] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [feedback, setFeedback] = useState('Click "Borrow 10" to practice regrouping Ones, then enter the vault code!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setRound(0);
    setBorrowedTen(false);
    setCodeInput('');
    setFeedback('Subtract carefully (borrowing when top digit < bottom digit) to unlock each vault!');
    setStatus('playing');
  }, []);

  const current = puzzles[round];
  const expected = current.top - current.bottom;
  const topOnes = current.top % 10;
  const botOnes = current.bottom % 10;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(codeInput.trim()) === expected) {
      playFx('success');
      if (round + 1 >= puzzles.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback(`Vault #${round + 1} cracked! ${current.top} - ${current.bottom} = ${expected}!`);
        setRound((r) => r + 1);
        setBorrowedTen(false);
        setCodeInput('');
      }
    } else {
      playFx('error');
      setFeedback(`Not quite! Remember: ${topOnes} < ${botOnes}, so borrow 1 Ten to make ${topOnes + 10} - ${botOnes} = ${topOnes + 10 - botOnes} Ones.`);
    }
  };

  return (
    <GameShell
      title="Treasure Vault Unlocker"
      instructions="Solve each borrowing subtraction puzzle to open all 3 treasure vault locks."
      roundLabel={`Lock ${round + 1} of ${puzzles.length}`}
      scoreValue={`${round * 100} Gold`}
      status={status}
      winHeadline="Treasure Vault Unlocked!"
      winSummary="You cracked every regrouping lock and found the golden star chest!"
      onRestart={initGame}
    >
      <div className="mx-auto max-w-md rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-6 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-900">
          <LockOpen className="h-4 w-4" />
          <span>Vault Combination #{round + 1}</span>
        </div>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => {
              playFx('click');
              setBorrowedTen((b) => !b);
            }}
            className="rounded-xl border border-amber-400 bg-white px-4 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 cursor-pointer"
          >
            {borrowedTen
              ? `Regrouped Ones: ${topOnes + 10} (borrowed 1 Ten!)`
              : 'Tap to Preview Borrow (+10 Ones)'}
          </button>
        </div>

        <div className="mx-auto mt-4 max-w-[180px] text-right font-mono text-3xl font-extrabold text-slate-900 tabular-nums space-y-1">
          <div>{current.top}</div>
          <div className="border-b-2 border-slate-800 pb-2">- {current.bottom}</div>
        </div>

        <form onSubmit={handleUnlock} className="mt-5 flex flex-col items-center gap-3">
          <input
            type="number"
            inputMode="numeric"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            placeholder="Vault code..."
            className="w-44 rounded-xl border-2 border-amber-400 bg-white px-4 py-2.5 text-center font-mono text-2xl font-bold text-slate-900 focus:border-amber-600 focus:outline-none tabular-nums"
            required
          />
          <button
            type="submit"
            className="w-full max-w-[200px] rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-amber-700 cursor-pointer"
          >
            Crack Lock!
          </button>
        </form>
        <p className="mt-3 text-xs font-medium text-slate-700">{feedback}</p>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. INTERACTIVE CLOCK SETTER (Time)                                         */
/* -------------------------------------------------------------------------- */
interface TargetTime {
  hour: number; // 1..12
  minute: number; // 0, 15, 30, 45 or multiples of 5
  label: string;
}

const CLOCK_TARGETS: Record<ActiveAge, TargetTime[]> = {
  6: [
    { hour: 3, minute: 0, label: '3:00 (3 o’clock)' },
    { hour: 7, minute: 30, label: '7:30 (Half past 7)' },
    { hour: 10, minute: 30, label: '10:30 (Half past 10)' },
  ],
  7: [
    { hour: 2, minute: 15, label: '2:15 (Quarter past 2)' },
    { hour: 5, minute: 45, label: '5:45 (Quarter to 6)' },
    { hour: 9, minute: 15, label: '9:15 (Quarter past 9)' },
  ],
  8: [
    { hour: 4, minute: 20, label: '4:20' },
    { hour: 8, minute: 35, label: '8:35' },
    { hour: 11, minute: 50, label: '11:50' },
  ],
};

export const ClockSetterGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const targets = CLOCK_TARGETS[age];
  const [round, setRound] = useState(0);
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(0);
  const [feedback, setFeedback] = useState('Click any number on the clock to move the hands, or use the Hour / Minute buttons!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setRound(0);
    setHour(12);
    setMinute(0);
    setFeedback('Set the analog clock hands to match the target digital time!');
    setStatus('playing');
  }, []);

  const target = targets[round];

  const hourAngle = ((hour % 12) + minute / 60) * 30;
  const minuteAngle = minute * 6;

  const checkTime = () => {
    if (hour === target.hour && minute === target.minute) {
      playFx('success');
      if (round + 1 >= targets.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback(`Spot on! That is ${target.label}! Try the next clock!`);
        setRound((r) => r + 1);
      }
    } else {
      playFx('error');
      setFeedback(`Your clock shows ${hour}:${minute.toString().padStart(2, '0')}. Keep adjusting to match ${target.hour}:${target.minute.toString().padStart(2, '0')}!`);
    }
  };

  return (
    <GameShell
      title="Interactive Clock Setter"
      instructions="Click clock numbers to snap the minute hand (by 5s), or tap Hour and Minute controls to match the target time."
      roundLabel={`Clock ${round + 1} of ${targets.length}`}
      scoreValue={round * 35}
      status={status}
      winHeadline="Master Timekeeper!"
      winSummary="You read and set every analog clock accurately!"
      onRestart={initGame}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 220 220" className="h-60 w-60 select-none">
            <circle cx="110" cy="110" r="100" fill="#ffffff" stroke="#334155" strokeWidth="6" />
            {Array.from({ length: 12 }, (_, idx) => {
              const num = idx + 1;
              const rad = ((num * 30 - 90) * Math.PI) / 180;
              const x = 110 + Math.cos(rad) * 76;
              const y = 110 + Math.sin(rad) * 76;
              return (
                <g
                  key={num}
                  onClick={() => {
                    playFx('click');
                    setMinute((num * 5) % 60);
                  }}
                  className="cursor-pointer"
                >
                  <circle cx={x} cy={y} r="15" fill="#f1f5f9" className="hover:fill-indigo-100" />
                  <text
                    x={x}
                    y={y + 5}
                    textAnchor="middle"
                    className="fill-slate-800 text-sm font-bold"
                  >
                    {num}
                  </text>
                </g>
              );
            })}
            {/* Hour Hand */}
            <line
              x1="110"
              y1="110"
              x2={110 + Math.sin((hourAngle * Math.PI) / 180) * 48}
              y2={110 - Math.cos((hourAngle * Math.PI) / 180) * 48}
              stroke="#1e293b"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Minute Hand */}
            <line
              x1="110"
              y1="110"
              x2={110 + Math.sin((minuteAngle * Math.PI) / 180) * 70}
              y2={110 - Math.cos((minuteAngle * Math.PI) / 180) * 70}
              stroke="#2563eb"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="110" cy="110" r="6" fill="#2563eb" />
          </svg>
          <div className="mt-2 font-mono text-lg font-bold text-slate-700 tabular-nums">
            Your Clock: {hour}:{minute.toString().padStart(2, '0')}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700">
              <Clock className="h-4 w-4" />
              <span>Set Clock To</span>
            </div>
            <div className="mt-1 font-mono text-3xl font-extrabold text-slate-900 tabular-nums">
              {target.label}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setHour((h) => (h % 12) + 1);
              }}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              +1 Hour
            </button>
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setHour((h) => (h === 1 ? 12 : h - 1));
              }}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              -1 Hour
            </button>
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setMinute((m) => (m + 5) % 60);
              }}
              className="rounded-xl border border-blue-300 bg-blue-50 px-3 py-2.5 text-sm font-bold text-blue-900 hover:bg-blue-100 cursor-pointer"
            >
              +5 Minutes
            </button>
            <button
              type="button"
              onClick={() => {
                playFx('click');
                setMinute((m) => (m + 15) % 60);
              }}
              className="rounded-xl border border-blue-300 bg-blue-50 px-3 py-2.5 text-sm font-bold text-blue-900 hover:bg-blue-100 cursor-pointer"
            >
              +15 Minutes
            </button>
          </div>

          <button
            type="button"
            onClick={checkTime}
            className="w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            Check Clock Time
          </button>
          <p className="text-center text-xs text-slate-600">{feedback}</p>
        </div>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. INDIAN MINI-MARKET CASHIER (Money in Indian Rupees ₹)                   */
/* -------------------------------------------------------------------------- */
interface MarketOrder {
  item: string;
  targetRupees: number;
  prompt: string;
}

const MARKET_ORDERS: Record<ActiveAge, MarketOrder[]> = {
  6: [
    { item: 'Fresh Mango', targetRupees: 17, prompt: 'Pay exact price: ₹17' },
    { item: 'Color Pencils', targetRupees: 28, prompt: 'Pay exact price: ₹28' },
    { item: 'Toy Spinning Top', targetRupees: 45, prompt: 'Pay exact price: ₹45' },
  ],
  7: [
    { item: 'Storybook (Paid ₹100 for ₹65 book)', targetRupees: 35, prompt: 'Return exact change: ₹35' },
    { item: 'Cricket Ball', targetRupees: 85, prompt: 'Pay exact price: ₹85' },
    { item: 'Puzzle Box (Paid ₹200 for ₹140 box)', targetRupees: 60, prompt: 'Return exact change: ₹60' },
  ],
  8: [
    { item: 'Backpack (Paid ₹500 for ₹365 bag)', targetRupees: 135, prompt: 'Return exact change: ₹135' },
    { item: 'Science Kit', targetRupees: 275, prompt: 'Pay exact price: ₹275' },
    { item: 'Art Set (Paid ₹500 for ₹220 set)', targetRupees: 280, prompt: 'Return exact change: ₹280' },
  ],
};

const RUPEE_DENOMINATIONS = [
  { value: 1, label: '₹1', kind: 'coin', color: 'bg-slate-200 border-slate-400 text-slate-900' },
  { value: 2, label: '₹2', kind: 'coin', color: 'bg-slate-200 border-slate-400 text-slate-900' },
  { value: 5, label: '₹5', kind: 'coin', color: 'bg-amber-200 border-amber-500 text-amber-950' },
  { value: 10, label: '₹10', kind: 'note', color: 'bg-orange-100 border-orange-400 text-orange-950' },
  { value: 20, label: '₹20', kind: 'note', color: 'bg-lime-100 border-lime-500 text-lime-950' },
  { value: 50, label: '₹50', kind: 'note', color: 'bg-cyan-100 border-cyan-500 text-cyan-950' },
  { value: 100, label: '₹100', kind: 'note', color: 'bg-violet-100 border-violet-400 text-violet-950' },
  { value: 200, label: '₹200', kind: 'note', color: 'bg-amber-100 border-amber-500 text-amber-950' },
  { value: 500, label: '₹500', kind: 'note', color: 'bg-stone-200 border-stone-500 text-stone-900' },
];

export const IndianCashierGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const orders = MARKET_ORDERS[age];
  const [round, setRound] = useState(0);
  const [tray, setTray] = useState<number[]>([]);
  const [feedback, setFeedback] = useState('Drag or tap ₹ coins and notes onto the counter tray!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setRound(0);
    setTray([]);
    setFeedback('Drag or tap ₹ coins and notes onto the counter tray!');
    setStatus('playing');
  }, []);

  const order = orders[round];
  const totalInTray = tray.reduce((a, b) => a + b, 0);

  const addMoney = (val: number) => {
    playFx('click');
    setTray((prev) => [...prev, val]);
  };

  const checkPayment = () => {
    if (totalInTray === order.targetRupees) {
      playFx('success');
      if (round + 1 >= orders.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback(`Exact ₹${order.targetRupees}! Customer says "Dhanyavaad!" Next customer!`);
        setRound((r) => r + 1);
        setTray([]);
      }
    } else if (totalInTray < order.targetRupees) {
      playFx('error');
      setFeedback(`Too little! You have ₹${totalInTray} and need ₹${order.targetRupees - totalInTray} more.`);
    } else {
      playFx('error');
      setFeedback(`Too much! You put ₹${totalInTray}. Tap a note in the tray to remove it!`);
    }
  };

  return (
    <GameShell
      title="Indian Mini-Market Cashier"
      instructions="Drag or tap ₹ coins and notes onto the cash counter to match the exact amount or return exact change."
      roundLabel={`Order ${round + 1} of ${orders.length}`}
      scoreValue={`₹${orders.slice(0, round).reduce((s, o) => s + o.targetRupees, 0)}`}
      status={status}
      winHeadline="Super Shopkeeper!"
      winSummary="Every Indian Rupee bill and change calculation was 100% accurate!"
      onRestart={initGame}
    >
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold text-amber-900">{order.item}</div>
          <div className="text-2xl font-extrabold text-slate-900 tabular-nums">{order.prompt}</div>
        </div>
        <div className="text-right">
          <div className="text-xs font-semibold text-slate-600">Tray Total</div>
          <div className="font-mono text-2xl font-extrabold text-indigo-700 tabular-nums">
            ₹{totalInTray}
          </div>
        </div>
      </div>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const val = Number(e.dataTransfer.getData('text/plain'));
          if (val > 0) addMoney(val);
        }}
        className="mt-4 min-h-[84px] rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 flex flex-wrap items-center gap-2"
      >
        {tray.length === 0 ? (
          <span className="text-sm text-slate-500">Drop or tap ₹ coins & notes below to place them here...</span>
        ) : (
          tray.map((amt, i) => (
            <button
              key={`${amt}-${i}`}
              type="button"
              onClick={() => {
                playFx('click');
                setTray((prev) => prev.filter((_, idx) => idx !== i));
              }}
              title="Click to remove"
              className="rounded-lg border border-indigo-400 bg-white px-3 py-1.5 font-mono text-sm font-bold text-indigo-800 hover:bg-rose-50 hover:border-rose-400 cursor-pointer"
            >
              ₹{amt} ×
            </button>
          ))
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {RUPEE_DENOMINATIONS.map((d) => (
          <button
            key={d.value}
            type="button"
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', String(d.value))}
            onClick={() => addMoney(d.value)}
            className={`border-2 px-4 py-2.5 font-mono text-sm font-extrabold transition-transform hover:scale-105 cursor-pointer ${
              d.kind === 'coin' ? 'rounded-full' : 'rounded-xl'
            } ${d.color}`}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={checkPayment}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
        >
          <Coins className="h-4 w-4" />
          Confirm ₹{totalInTray}
        </button>
        <button
          type="button"
          onClick={() => setTray([])}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          Clear Tray
        </button>
        <span className="text-xs font-medium text-slate-600">{feedback}</span>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. LAB SCALE BALANCER (Measurements)                                       */
/* -------------------------------------------------------------------------- */
interface MeasureChallenge {
  label: string;
  target: number;
  unit: 'g' | 'ml';
  pieces: { label: string; value: number }[];
}

const MEASURE_CHALLENGES: Record<ActiveAge, MeasureChallenge[]> = {
  6: [
    {
      label: 'Balance 500 g of apples',
      target: 500,
      unit: 'g',
      pieces: [
        { label: '100 g', value: 100 },
        { label: '200 g', value: 200 },
        { label: '250 g', value: 250 },
      ],
    },
    {
      label: 'Fill beaker to 300 ml of water',
      target: 300,
      unit: 'ml',
      pieces: [
        { label: '50 ml', value: 50 },
        { label: '100 ml', value: 100 },
        { label: '250 ml', value: 250 },
      ],
    },
  ],
  7: [
    {
      label: 'Balance 1 kg (1000 g) of sugar',
      target: 1000,
      unit: 'g',
      pieces: [
        { label: '100 g', value: 100 },
        { label: '250 g', value: 250 },
        { label: '500 g', value: 500 },
      ],
    },
    {
      label: 'Fill jug to 1 liter (1000 ml)',
      target: 1000,
      unit: 'ml',
      pieces: [
        { label: '100 ml', value: 100 },
        { label: '250 ml', value: 250 },
        { label: '500 ml', value: 500 },
      ],
    },
  ],
  8: [
    {
      label: 'Measure 1 kg 350 g (1350 g) of rice',
      target: 1350,
      unit: 'g',
      pieces: [
        { label: '100 g', value: 100 },
        { label: '250 g', value: 250 },
        { label: '500 g', value: 500 },
        { label: '1 kg (1000g)', value: 1000 },
      ],
    },
    {
      label: 'Measure 1 l 450 ml (1450 ml) juice',
      target: 1450,
      unit: 'ml',
      pieces: [
        { label: '50 ml', value: 50 },
        { label: '200 ml', value: 200 },
        { label: '500 ml', value: 500 },
        { label: '1 l (1000ml)', value: 1000 },
      ],
    },
  ],
};

export const LabScaleBalancerGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const challenges = MEASURE_CHALLENGES[age];
  const [round, setRound] = useState(0);
  const [pan, setPan] = useState<number[]>([]);
  const [feedback, setFeedback] = useState('Drag or tap weights/beakers onto the scale pan to balance it!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setRound(0);
    setPan([]);
    setFeedback('Drag or tap weights/beakers onto the scale pan to balance it!');
    setStatus('playing');
  }, []);

  const current = challenges[round];
  const currentTotal = pan.reduce((a, b) => a + b, 0);
  const progressRatio = Math.min(100, Math.round((currentTotal / current.target) * 100));

  const addPiece = (val: number) => {
    playFx('click');
    const nextTotal = currentTotal + val;
    setPan((prev) => [...prev, val]);
    if (nextTotal === current.target) {
      playFx('success');
      if (round + 1 >= challenges.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback(`Balanced at ${current.target} ${current.unit}! Next lab experiment!`);
        setRound((r) => r + 1);
        setPan([]);
      }
    } else if (nextTotal > current.target) {
      playFx('error');
      setFeedback(`Too heavy (${nextTotal} ${current.unit})! Tap Reset Pan or remove a piece.`);
    }
  };

  return (
    <GameShell
      title="Lab Scale Balancer"
      instructions="Drag or tap exact metric weights and liquid beakers to balance the target measurement."
      roundLabel={`Experiment ${round + 1} of ${challenges.length}`}
      scoreValue={`${currentTotal} / ${current.target} ${current.unit}`}
      status={status}
      winHeadline="Metric Lab Scientist!"
      winSummary="You balanced every gram and milliliter like a true scientist!"
      onRestart={initGame}
    >
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <Scale className="h-5 w-5 text-indigo-600" />
            <span>{current.label}</span>
          </div>
          <span className="font-mono text-sm font-bold text-indigo-700 tabular-nums">
            Target: {current.target} {current.unit}
          </span>
        </div>

        <div className="mt-4 h-4 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            style={{ width: `${progressRatio}%` }}
            className={`h-full transition-all duration-200 ${
              currentTotal > current.target ? 'bg-rose-500' : 'bg-emerald-500'
            }`}
          />
        </div>

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const val = Number(e.dataTransfer.getData('text/plain'));
            if (val > 0) addPiece(val);
          }}
          className="mt-4 min-h-[76px] rounded-xl border-2 border-dashed border-indigo-300 bg-white p-3 flex flex-wrap items-center gap-2"
        >
          {pan.length === 0 ? (
            <span className="text-sm text-slate-500">Drop or tap measurement pieces below onto the pan...</span>
          ) : (
            pan.map((val, i) => (
              <button
                key={`${val}-${i}`}
                type="button"
                onClick={() => setPan((prev) => prev.filter((_, idx) => idx !== i))}
                className="rounded-lg bg-indigo-50 border border-indigo-200 px-3 py-1 font-mono text-xs font-bold text-indigo-800 cursor-pointer"
              >
                {val} {current.unit} ×
              </button>
            ))
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          {current.pieces.map((p) => (
            <button
              key={p.label}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', String(p.value))}
              onClick={() => addPiece(p.value)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm font-bold text-slate-800 hover:border-indigo-500 hover:bg-indigo-50 cursor-pointer"
            >
              + {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPan([])}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            Reset Pan
          </button>
        </div>
        <p className="mt-3 text-xs font-medium text-slate-600">{feedback}</p>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. ARRAY BUILDER (Multiplication)                                          */
/* -------------------------------------------------------------------------- */
const ARRAY_TARGETS: Record<ActiveAge, { rows: number; cols: number }[]> = {
  6: [
    { rows: 2, cols: 4 },
    { rows: 3, cols: 3 },
    { rows: 3, cols: 5 },
  ],
  7: [
    { rows: 4, cols: 5 },
    { rows: 3, cols: 6 },
    { rows: 5, cols: 6 },
  ],
  8: [
    { rows: 4, cols: 7 },
    { rows: 6, cols: 6 },
    { rows: 5, cols: 8 },
  ],
};

export const ArrayBuilderGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const targets = ARRAY_TARGETS[age];
  const [round, setRound] = useState(0);
  const [rows, setRows] = useState(1);
  const [cols, setCols] = useState(1);
  const [feedback, setFeedback] = useState('Click any cell in the grid (or use + / - buttons) to build the multiplication array!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setRound(0);
    setRows(1);
    setCols(1);
    setFeedback('Click any cell in the grid (or use + / - buttons) to build the exact rows × columns array!');
    setStatus('playing');
  }, []);

  const target = targets[round];
  const product = rows * cols;

  const checkArray = () => {
    if (rows === target.rows && cols === target.cols) {
      playFx('success');
      if (round + 1 >= targets.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback(`Awesome! ${target.rows} rows × ${target.cols} columns = ${target.rows * target.cols} stars!`);
        setRound((r) => r + 1);
        setRows(1);
        setCols(1);
      }
    } else {
      playFx('error');
      setFeedback(`You built ${rows} rows × ${cols} columns (${product}). Goal is ${target.rows} rows × ${target.cols} columns!`);
    }
  };

  return (
    <GameShell
      title="Array Builder"
      instructions="Tap the grid corner (or adjust Rows & Columns) to light up the exact multiplication array."
      roundLabel={`Array ${round + 1} of ${targets.length}`}
      scoreValue={`${rows} × ${cols} = ${product}`}
      status={status}
      winHeadline="Array Architect!"
      winSummary="You built every rows × columns star array accurately!"
      onRestart={initGame}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
        <div className="rounded-2xl border border-slate-200 bg-slate-900 p-4 flex flex-col items-center">
          <div className="grid grid-cols-8 gap-1.5">
            {Array.from({ length: 6 }, (_, r) =>
              Array.from({ length: 8 }, (_, c) => {
                const active = r < rows && c < cols;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => {
                      playFx('click');
                      setRows(r + 1);
                      setCols(c + 1);
                    }}
                    className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                      active
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-600 hover:bg-slate-700'
                    }`}
                  >
                    <Star className={`h-4 w-4 ${active ? 'fill-slate-950' : ''}`} />
                  </button>
                );
              })
            )}
          </div>
          <div className="mt-3 font-mono text-sm font-bold text-amber-300 tabular-nums">
            Selected: {rows} rows × {cols} columns = {product} stars
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
          <div>
            <div className="text-xs font-bold text-indigo-700">Build This Array</div>
            <div className="mt-1 font-mono text-3xl font-extrabold text-slate-900 tabular-nums">
              {target.rows} rows × {target.cols} columns
            </div>
            <p className="mt-1 text-sm text-slate-600">
              Total target: {target.rows * target.cols} stars
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
              <div className="text-xs font-semibold text-slate-500">Rows</div>
              <div className="mt-1 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setRows((r) => Math.max(1, r - 1))}
                  className="h-8 w-8 rounded-lg bg-slate-100 font-bold cursor-pointer"
                >
                  -
                </button>
                <span className="font-mono text-lg font-bold tabular-nums">{rows}</span>
                <button
                  type="button"
                  onClick={() => setRows((r) => Math.min(6, r + 1))}
                  className="h-8 w-8 rounded-lg bg-slate-100 font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
              <div className="text-xs font-semibold text-slate-500">Columns</div>
              <div className="mt-1 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setCols((c) => Math.max(1, c - 1))}
                  className="h-8 w-8 rounded-lg bg-slate-100 font-bold cursor-pointer"
                >
                  -
                </button>
                <span className="font-mono text-lg font-bold tabular-nums">{cols}</span>
                <button
                  type="button"
                  onClick={() => setCols((c) => Math.min(8, c + 1))}
                  className="h-8 w-8 rounded-lg bg-slate-100 font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={checkArray}
            className="w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            Check Array!
          </button>
          <p className="text-xs text-slate-600">{feedback}</p>
        </div>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. RAPID-FIRE TABLE NINJA (Tricky Tables 2 to 12)                          */
/* -------------------------------------------------------------------------- */
export const TableNinjaGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const defaultTable = age === 6 ? 2 : age === 7 ? 7 : 9;
  const [selectedTable, setSelectedTable] = useState<number | 'mix'>(defaultTable);
  const [question, setQuestion] = useState({ a: defaultTable, b: 3 });
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(35);
  const [feedback, setFeedback] = useState('Slice 8 answers before time runs out!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const makeQuestion = useCallback((tbl: number | 'mix') => {
    const a = tbl === 'mix' ? 2 + Math.floor(Math.random() * 11) : tbl;
    const b = 1 + Math.floor(Math.random() * 12);
    return { a, b };
  }, []);

  const initGame = useCallback(
    (tbl: number | 'mix' = selectedTable) => {
      setStreak(0);
      setTimeLeft(35);
      setQuestion(makeQuestion(tbl));
      setFeedback('Pick a table (2–12 or Mix) and slice 8 right answers!');
      setStatus('playing');
    },
    [makeQuestion, selectedTable]
  );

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

  const correct = question.a * question.b;
  const options = useMemo(() => {
    const set = new Set<number>([correct]);
    while (set.size < 4) {
      const offset = (Math.floor(Math.random() * 5) - 2) * question.a || 2;
      const cand = Math.max(1, correct + offset + (set.size % 2 === 0 ? 1 : -1));
      set.add(cand);
    }
    return Array.from(set).sort((x, y) => x - y);
  }, [correct, question.a]);

  const handleAnswer = (val: number) => {
    if (val === correct) {
      playFx('success');
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak >= 8) {
        setStatus('won');
        onWin();
      } else {
        setFeedback(`Nice slice! ${question.a} × ${question.b} = ${correct}!`);
        setQuestion(makeQuestion(selectedTable));
      }
    } else {
      playFx('error');
      setFeedback(`Oops! ${question.a} × ${question.b} = ${correct}. Try the next one!`);
      setQuestion(makeQuestion(selectedTable));
    }
  };

  return (
    <GameShell
      title="Rapid-Fire Table Ninja"
      instructions="Select any multiplication table from 2 to 12 (or Mix) and slice 8 correct products before the countdown hits zero."
      roundLabel={`${streak}/8 Sliced`}
      scoreValue={streak * 15}
      timerSeconds={timeLeft}
      status={status}
      winHeadline="Times-Table Ninja!"
      winSummary={`You sliced 8 table challenges with ${timeLeft} seconds remaining!`}
      onRestart={() => initGame(selectedTable)}
    >
      <div className="mb-5 flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-bold text-slate-600 mr-1">Practice Table:</span>
        {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 'mix' as const].map((tbl) => (
          <button
            key={String(tbl)}
            type="button"
            onClick={() => {
              setSelectedTable(tbl);
              initGame(tbl);
            }}
            className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold cursor-pointer ${
              selectedTable === tbl
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {tbl === 'mix' ? 'Mix' : `${tbl}×`}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-center text-white">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300">
          <Swords className="h-4 w-4" />
          <span>Slice the Answer!</span>
        </div>
        <div className="mt-3 font-mono text-5xl font-extrabold tabular-nums">
          {question.a} × {question.b} = ?
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 max-w-lg mx-auto">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleAnswer(opt)}
              className="rounded-xl bg-white py-3.5 font-mono text-2xl font-extrabold text-slate-900 hover:bg-amber-300 transition-colors cursor-pointer tabular-nums"
            >
              {opt}
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-300">{feedback}</p>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 8. FAIR SHARE PICNIC (Division)                                            */
/* -------------------------------------------------------------------------- */
const PICNIC_ROUNDS: Record<ActiveAge, { totalCookies: number; friends: number }[]> = {
  6: [
    { totalCookies: 8, friends: 2 },
    { totalCookies: 12, friends: 3 },
  ],
  7: [
    { totalCookies: 16, friends: 4 },
    { totalCookies: 15, friends: 3 },
  ],
  8: [
    { totalCookies: 20, friends: 4 },
    { totalCookies: 18, friends: 3 },
  ],
};

const FRIEND_NAMES = ['Bear', 'Rabbit', 'Owl', 'Fox'];

export const FairSharePicnicGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const rounds = PICNIC_ROUNDS[age];
  const [round, setRound] = useState(0);
  const [plates, setPlates] = useState<number[]>([]);
  const [basket, setBasket] = useState(0);
  const [feedback, setFeedback] = useState('Tap or drag cookies onto each friend’s plate so everyone gets the exact same!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const loadRound = useCallback(
    (idx: number) => {
      const r = rounds[idx];
      setPlates(Array(r.friends).fill(0));
      setBasket(r.totalCookies);
    },
    [rounds]
  );

  const initGame = useCallback(() => {
    setRound(0);
    loadRound(0);
    setFeedback('Share every cookie equally among your picnic friends!');
    setStatus('playing');
  }, [loadRound]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const current = rounds[round];
  const perFriend = current.totalCookies / current.friends;

  const giveCookie = (plateIdx: number) => {
    if (basket <= 0) return;
    playFx('click');
    const nextPlates = [...plates];
    nextPlates[plateIdx] += 1;
    const nextBasket = basket - 1;
    setPlates(nextPlates);
    setBasket(nextBasket);

    if (nextBasket === 0) {
      const allEqual = nextPlates.every((p) => p === perFriend);
      if (allEqual) {
        playFx('success');
        if (round + 1 >= rounds.length) {
          setStatus('won');
          onWin();
        } else {
          setFeedback(`Fair share! ${current.totalCookies} ÷ ${current.friends} = ${perFriend} cookies each!`);
          const nextIdx = round + 1;
          setRound(nextIdx);
          loadRound(nextIdx);
        }
      } else {
        playFx('error');
        setFeedback(`Oops! Plates are uneven (${nextPlates.join(', ')}). Click Reset Round to try sharing equally!`);
      }
    }
  };

  return (
    <GameShell
      title="Fair Share Picnic"
      instructions="Drag or tap cookies from the Picnic Basket onto each friend’s plate until everyone has an equal share."
      roundLabel={`Picnic ${round + 1} of ${rounds.length}`}
      scoreValue={`${basket} Cookies Left`}
      status={status}
      winHeadline="Fair-Share Champion!"
      winSummary="Every animal friend received an equal share of picnic cookies!"
      onRestart={initGame}
    >
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-lg font-extrabold text-slate-900">
            Share {current.totalCookies} cookies among {current.friends} friends
          </div>
          <p className="text-xs text-slate-600">{feedback}</p>
        </div>

        <div className="flex items-center gap-2">
          <div
            draggable={basket > 0}
            onDragStart={(e) => e.dataTransfer.setData('text/plain', 'cookie')}
            className="rounded-xl border-2 border-amber-400 bg-white px-4 py-2 font-mono text-sm font-bold text-amber-900 cursor-grab"
          >
            Cookie Basket ({basket})
          </div>
          <button
            type="button"
            onClick={() => loadRound(round)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            Reset Round
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {plates.map((count, idx) => (
          <button
            key={FRIEND_NAMES[idx]}
            type="button"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              giveCookie(idx);
            }}
            onClick={() => giveCookie(idx)}
            className="flex min-h-[120px] flex-col items-center justify-between rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/70 p-4 hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            <span className="text-base font-extrabold text-emerald-950">
              {FRIEND_NAMES[idx]}’s Plate
            </span>
            <span className="font-mono text-3xl font-extrabold text-emerald-700 tabular-nums">
              {count}
            </span>
            <span className="text-xs font-semibold text-emerald-800">+ Drop / Tap Cookie</span>
          </button>
        ))}
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 9. FRACTION PIZZA CHEF (Fractions)                                         */
/* -------------------------------------------------------------------------- */
interface PizzaOrder {
  numerator: number;
  denominator: number;
  topping: string;
}

const PIZZA_ORDERS: Record<ActiveAge, PizzaOrder[]> = {
  6: [
    { numerator: 1, denominator: 2, topping: 'Cheese' },
    { numerator: 1, denominator: 4, topping: 'Tomato' },
    { numerator: 2, denominator: 4, topping: 'Corn' },
  ],
  7: [
    { numerator: 2, denominator: 3, topping: 'Mushroom' },
    { numerator: 3, denominator: 4, topping: 'Olive' },
    { numerator: 3, denominator: 6, topping: 'Bell Pepper' },
  ],
  8: [
    { numerator: 3, denominator: 4, topping: 'Paneer' },
    { numerator: 5, denominator: 6, topping: 'Pepperoni' },
    { numerator: 2, denominator: 3, topping: 'Basil' },
  ],
};

export const FractionPizzaGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const orders = PIZZA_ORDERS[age];
  const [round, setRound] = useState(0);
  const [sliceCount, setSliceCount] = useState(2);
  const [toppedSlices, setToppedSlices] = useState<number[]>([]);
  const [feedback, setFeedback] = useState('Step 1: Slice the pizza to match the Denominator! Step 2: Tap slices to add toppings!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setRound(0);
    setSliceCount(2);
    setToppedSlices([]);
    setFeedback('Cut the pizza into the right number of equal slices, then tap or drag toppings onto the slices!');
    setStatus('playing');
  }, []);

  const order = orders[round];

  const toggleSlice = (idx: number) => {
    playFx('click');
    setToppedSlices((prev) =>
      prev.includes(idx) ? prev.filter((s) => s !== idx) : [...prev, idx]
    );
  };

  const servePizza = () => {
    if (sliceCount === order.denominator && toppedSlices.length === order.numerator) {
      playFx('success');
      if (round + 1 >= orders.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback(`Bellissimo! You served ${order.numerator}/${order.denominator} ${order.topping} pizza!`);
        setRound((r) => r + 1);
        setSliceCount(2);
        setToppedSlices([]);
      }
    } else {
      playFx('error');
      setFeedback(
        `Check the order: cut into ${order.denominator} equal slices (bottom number) and top ${order.numerator} slices (top number)!`
      );
    }
  };

  return (
    <GameShell
      title="Fraction Pizza Chef"
      instructions="Cut the pizza into the Denominator’s equal slices, then tap or drag toppings onto the Numerator’s slices."
      roundLabel={`Order ${round + 1} of ${orders.length}`}
      scoreValue={round * 35}
      status={status}
      winHeadline="Master Fraction Chef!"
      winSummary="Every customer received the exact pizza fraction they ordered!"
      onRestart={initGame}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 220 220" className="h-60 w-60 select-none">
            <circle cx="110" cy="110" r="98" fill="#f59e0b" stroke="#b45309" strokeWidth="4" />
            {Array.from({ length: sliceCount }, (_, i) => {
              const startAngle = (i * 360) / sliceCount - 90;
              const endAngle = ((i + 1) * 360) / sliceCount - 90;
              const startRad = (startAngle * Math.PI) / 180;
              const endRad = (endAngle * Math.PI) / 180;
              const x1 = 110 + 88 * Math.cos(startRad);
              const y1 = 110 + 88 * Math.sin(startRad);
              const x2 = 110 + 88 * Math.cos(endRad);
              const y2 = 110 + 88 * Math.sin(endRad);
              const largeArc = 360 / sliceCount > 180 ? 1 : 0;
              const isTopped = toppedSlices.includes(i);
              const midRad = (((startAngle + endAngle) / 2) * Math.PI) / 180;
              const tx = 110 + 48 * Math.cos(midRad);
              const ty = 110 + 48 * Math.sin(midRad);

              return (
                <g
                  key={i}
                  onClick={() => toggleSlice(i)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (!isTopped) toggleSlice(i);
                  }}
                  className="cursor-pointer"
                >
                  <path
                    d={`M 110 110 L ${x1} ${y1} A 88 88 0 ${largeArc} 1 ${x2} ${y2} Z`}
                    fill={isTopped ? '#ef4444' : '#fde68a'}
                    stroke="#92400e"
                    strokeWidth="2.5"
                    className="transition-colors hover:opacity-90"
                  />
                  {isTopped && <circle cx={tx} cy={ty} r="9" fill="#fef3c7" />}
                </g>
              );
            })}
          </svg>
          <div className="mt-2 font-mono text-base font-bold text-slate-800 tabular-nums">
            Your Pizza: {toppedSlices.length}/{sliceCount}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700">
              <Pizza className="h-4 w-4" />
              <span>Customer Ticket</span>
            </div>
            <div className="mt-1 text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
              {order.numerator}/{order.denominator} {order.topping}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-600 mb-2">
              1. Choose Equal Slices (Denominator):
            </div>
            <div className="flex flex-wrap gap-2">
              {[2, 3, 4, 6].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => {
                    playFx('click');
                    setSliceCount(cnt);
                    setToppedSlices([]);
                  }}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold cursor-pointer ${
                    sliceCount === cnt
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {cnt} Slices
                </button>
              ))}
            </div>
          </div>

          <div
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', 'topping')}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-900 cursor-grab"
          >
            <Flame className="h-4 w-4 text-rose-600" />
            2. Tap slices or drag {order.topping} topping onto {order.numerator} slices
          </div>

          <button
            type="button"
            onClick={servePizza}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            Serve Pizza!
          </button>
          <p className="text-xs text-slate-600">{feedback}</p>
        </div>
      </div>
    </GameShell>
  );
};
