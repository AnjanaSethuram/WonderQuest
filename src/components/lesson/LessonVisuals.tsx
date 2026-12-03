import React from 'react';
import type { LessonCard } from '../../types/curriculum';

interface LessonVisualsProps {
  visualType?: LessonCard['visualType'];
}

export const LessonVisuals: React.FC<LessonVisualsProps> = ({ visualType }) => {
  if (!visualType) return null;

  switch (visualType) {
    case 'parts-of-speech':
      return (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-3.5">
            <div className="text-xs font-bold text-blue-800">Nouns (Names)</div>
            <div className="mt-1 text-base font-extrabold text-slate-900">doctor · school · cat</div>
          </div>
          <div className="rounded-xl border border-violet-200 bg-violet-50 p-3.5">
            <div className="text-xs font-bold text-violet-800">Pronouns (Stand-ins)</div>
            <div className="mt-1 text-base font-extrabold text-slate-900">he · she · it · they</div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">
            <div className="text-xs font-bold text-amber-800">Adjectives (Describe)</div>
            <div className="mt-1 text-base font-extrabold text-slate-900">red · tiny · sweet</div>
          </div>
        </div>
      );

    case 'sentence-parts':
      return (
        <div className="mt-4 flex flex-col sm:flex-row items-stretch gap-3">
          <div className="flex-1 rounded-xl border border-blue-200 bg-blue-50 p-3.5">
            <div className="text-xs font-bold text-blue-800">1. Subject (Who or What)</div>
            <div className="mt-1 text-lg font-extrabold text-blue-950">The curious owl</div>
          </div>
          <div className="flex items-center justify-center font-mono text-lg font-bold text-slate-400">
            +
          </div>
          <div className="flex-1 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
            <div className="text-xs font-bold text-emerald-800">2. Predicate (What happens)</div>
            <div className="mt-1 text-lg font-extrabold text-emerald-950">reads a bright book.</div>
          </div>
        </div>
      );

    case 'articles-vowels':
      return (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-rose-700">Vowel Sounds → Use "an"</div>
              <div className="mt-1.5 flex gap-2">
                {['A', 'E', 'I', 'O', 'U'].map((v) => (
                  <span
                    key={v}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-600 font-display text-base font-extrabold text-white"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-sm font-semibold text-slate-700">
              All other consonant sounds → <strong className="text-sky-700">a</strong> · Specific/unique → <strong className="text-amber-700">the</strong>
            </div>
          </div>
        </div>
      );

    case 'verb-action':
      return (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
            <div className="text-xs font-bold text-slate-500">I</div>
            <div className="mt-0.5 text-xl font-extrabold text-indigo-700">am</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
            <div className="text-xs font-bold text-slate-500">He / She / It (1)</div>
            <div className="mt-0.5 text-xl font-extrabold text-blue-700">is</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
            <div className="text-xs font-bold text-slate-500">We / You / They (Many)</div>
            <div className="mt-0.5 text-xl font-extrabold text-emerald-700">are</div>
          </div>
        </div>
      );

    case 'place-value-add':
      return (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto text-center font-mono tabular-nums">
            <div className="text-xs font-bold text-amber-900">H</div>
            <div className="text-xs font-bold text-amber-900">T (Carry +1)</div>
            <div className="text-xs font-bold text-amber-900">O</div>
            <div className="rounded bg-white py-1 font-bold">2</div>
            <div className="rounded bg-white py-1 font-bold">4</div>
            <div className="rounded bg-white py-1 font-bold">8</div>
            <div className="rounded bg-white py-1 font-bold">+ 1</div>
            <div className="rounded bg-white py-1 font-bold">2</div>
            <div className="rounded bg-white py-1 font-bold">6</div>
            <div className="rounded bg-amber-600 py-1 font-bold text-white">3</div>
            <div className="rounded bg-amber-600 py-1 font-bold text-white">7</div>
            <div className="rounded bg-amber-600 py-1 font-bold text-white">4</div>
          </div>
        </div>
      );

    case 'place-value-sub':
      return (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto text-center font-mono tabular-nums">
            <div className="text-xs font-bold text-slate-600">H</div>
            <div className="text-xs font-bold text-rose-700">T (-1)</div>
            <div className="text-xs font-bold text-emerald-700">O (+10)</div>
            <div className="rounded bg-white py-1 font-bold">3</div>
            <div className="rounded bg-rose-100 py-1 font-bold text-rose-900">3 (was 4)</div>
            <div className="rounded bg-emerald-100 py-1 font-bold text-emerald-900">12</div>
            <div className="rounded bg-white py-1 font-bold">- 1</div>
            <div className="rounded bg-white py-1 font-bold">1</div>
            <div className="rounded bg-white py-1 font-bold">7</div>
            <div className="rounded bg-slate-900 py-1 font-bold text-white">2</div>
            <div className="rounded bg-slate-900 py-1 font-bold text-white">2</div>
            <div className="rounded bg-slate-900 py-1 font-bold text-white">5</div>
          </div>
        </div>
      );

    case 'clock-quarters':
      return (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          {[
            { label: 'O’clock (:00)', minAngle: 0 },
            { label: 'Quarter past (:15)', minAngle: 90 },
            { label: 'Half past (:30)', minAngle: 180 },
            { label: 'Quarter to (:45)', minAngle: 270 },
          ].map((c) => (
            <div key={c.label} className="flex flex-col items-center">
              <svg viewBox="0 0 80 80" className="h-16 w-16">
                <circle cx="40" cy="40" r="35" fill="#fff" stroke="#334155" strokeWidth="3" />
                <line x1="40" y1="40" x2="40" y2="23" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
                <line
                  x1="40"
                  y1="40"
                  x2={40 + Math.sin((c.minAngle * Math.PI) / 180) * 26}
                  y2={40 - Math.cos((c.minAngle * Math.PI) / 180) * 26}
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="40" cy="40" r="2.5" fill="#2563eb" />
              </svg>
              <span className="mt-1 text-xs font-bold text-slate-700">{c.label}</span>
            </div>
          ))}
        </div>
      );

    case 'indian-rupees':
      return (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {[
            { label: '₹1', c: 'rounded-full bg-slate-200 text-slate-900' },
            { label: '₹2', c: 'rounded-full bg-slate-200 text-slate-900' },
            { label: '₹5', c: 'rounded-full bg-amber-200 text-amber-950' },
            { label: '₹10', c: 'rounded-lg bg-orange-100 text-orange-950' },
            { label: '₹20', c: 'rounded-lg bg-lime-100 text-lime-950' },
            { label: '₹50', c: 'rounded-lg bg-cyan-100 text-cyan-950' },
            { label: '₹100', c: 'rounded-lg bg-violet-100 text-violet-950' },
            { label: '₹200', c: 'rounded-lg bg-amber-100 text-amber-950' },
            { label: '₹500', c: 'rounded-lg bg-stone-200 text-stone-900' },
          ].map((item) => (
            <span
              key={item.label}
              className={`border border-slate-300 px-3 py-1.5 font-mono text-xs font-extrabold ${item.c}`}
            >
              {item.label}
            </span>
          ))}
        </div>
      );

    case 'measurement-units':
      return (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-sky-200 bg-sky-50 p-3">
            <div className="text-xs font-bold text-sky-900">Length</div>
            <div className="mt-1 font-mono text-sm font-bold text-slate-900">1 m = 100 cm</div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
            <div className="text-xs font-bold text-amber-900">Weight</div>
            <div className="mt-1 font-mono text-sm font-bold text-slate-900">1 kg = 1000 g</div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
            <div className="text-xs font-bold text-emerald-900">Capacity</div>
            <div className="mt-1 font-mono text-sm font-bold text-slate-900">1 l = 1000 ml</div>
          </div>
        </div>
      );

    case 'multiplication-array':
      return (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row items-center gap-4">
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="h-5 w-5 rounded bg-amber-500" />
            ))}
          </div>
          <div className="text-sm font-bold text-slate-800 font-mono">
            3 rows × 4 columns = 12 (same as 4 + 4 + 4)
          </div>
        </div>
      );

    case 'tables-tricks':
      return (
        <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4">
          <div className="text-xs font-bold text-indigo-900">9-Times Finger Trick: 9 × 4</div>
          <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-xs font-bold">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((f) => (
              <span
                key={f}
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                  f === 4
                    ? 'bg-slate-300 text-slate-600 line-through'
                    : f < 4
                    ? 'bg-indigo-600 text-white'
                    : 'bg-amber-500 text-white'
                }`}
              >
                {f}
              </span>
            ))}
          </div>
          <div className="mt-2 text-xs font-semibold text-slate-700">
            3 fingers left (30) + 6 fingers right (6) = 36!
          </div>
        </div>
      );

    case 'division-sharing':
      return (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {[1, 2, 3].map((plate) => (
            <div key={plate} className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-center">
              <div className="text-xs font-bold text-emerald-900">Plate {plate}</div>
              <div className="mt-1 font-mono text-sm font-extrabold text-slate-900">4 cookies</div>
            </div>
          ))}
          <span className="font-mono text-sm font-bold text-slate-700">12 ÷ 3 = 4 each!</span>
        </div>
      );

    case 'fraction-bars':
      return (
        <div className="mt-4 space-y-2 max-w-md">
          <div className="flex h-7 rounded-lg overflow-hidden border border-slate-300">
            <div className="w-full bg-indigo-600 text-xs font-bold text-white flex items-center justify-center">
              1 Whole
            </div>
          </div>
          <div className="flex h-7 rounded-lg overflow-hidden border border-slate-300">
            <div className="w-1/2 bg-blue-500 text-xs font-bold text-white flex items-center justify-center border-r border-white">
              1/2
            </div>
            <div className="w-1/2 bg-slate-100 text-xs font-bold text-slate-600 flex items-center justify-center">
              1/2
            </div>
          </div>
          <div className="flex h-7 rounded-lg overflow-hidden border border-slate-300">
            {[1, 2, 3, 4].map((q) => (
              <div
                key={q}
                className={`w-1/4 text-xs font-bold flex items-center justify-center border-r last:border-r-0 border-white ${
                  q === 1 ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                1/4
              </div>
            ))}
          </div>
        </div>
      );

    case 'seasons-cycle':
      return (
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { name: 'Summer', cls: 'bg-amber-100 text-amber-900 border-amber-300' },
            { name: 'Monsoon', cls: 'bg-sky-100 text-sky-900 border-sky-300' },
            { name: 'Autumn', cls: 'bg-orange-100 text-orange-900 border-orange-300' },
            { name: 'Winter', cls: 'bg-indigo-100 text-indigo-900 border-indigo-300' },
            { name: 'Spring', cls: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
          ].map((s, idx) => (
            <span key={s.name} className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${s.cls}`}>
              {idx + 1}. {s.name}
            </span>
          ))}
        </div>
      );

    case 'clothes-fabrics':
      return (
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { f: 'Cotton', src: 'Cotton Plant -> Cool' },
            { f: 'Wool', src: 'Sheep -> Warm' },
            { f: 'Silk', src: 'Silkworm -> Shiny' },
            { f: 'Nylon', src: 'Lab -> Waterproof' },
          ].map((item) => (
            <div key={item.f} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
              <div className="text-sm font-extrabold text-slate-900">{item.f}</div>
              <div className="text-xs text-slate-600">{item.src}</div>
            </div>
          ))}
        </div>
      );

    case 'neighbourhood-map':
      return (
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { place: 'Hospital', helper: 'Doctor & Nurse' },
            { place: 'Fire Station', helper: 'Firefighter' },
            { place: 'Post Office', helper: 'Postman' },
            { place: 'School', helper: 'Teacher' },
          ].map((item) => (
            <div key={item.place} className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5">
              <div className="text-xs font-bold text-emerald-900">{item.place}</div>
              <div className="text-xs text-slate-700">{item.helper}</div>
            </div>
          ))}
        </div>
      );

    case 'solar-orbit':
      return (
        <div className="mt-4 rounded-xl bg-slate-950 p-4 text-white overflow-x-auto">
          <div className="flex items-center gap-3 min-w-max">
            <span className="h-8 w-8 rounded-full bg-amber-400 shrink-0" title="Sun" />
            {[
              { n: 'Mercury', c: 'bg-stone-400' },
              { n: 'Venus', c: 'bg-amber-300' },
              { n: 'Earth', c: 'bg-blue-500' },
              { n: 'Mars', c: 'bg-rose-500' },
              { n: 'Jupiter', c: 'bg-orange-400' },
              { n: 'Saturn', c: 'bg-yellow-400' },
              { n: 'Uranus', c: 'bg-cyan-400' },
              { n: 'Neptune', c: 'bg-indigo-500' },
            ].map((p, idx) => (
              <div key={p.n} className="flex flex-col items-center gap-1">
                <span className={`h-4 w-4 rounded-full ${p.c}`} />
                <span className="text-[11px] font-semibold text-slate-200">
                  {idx + 1}. {p.n}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'early-humans-timeline':
      return (
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            '1. Cave Shelter',
            '2. Stone Tools',
            '3. Fire Sparks',
            '4. Farming & Wheel',
          ].map((stage) => (
            <div
              key={stage}
              className="rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-xs font-bold text-amber-950"
            >
              {stage}
            </div>
          ))}
        </div>
      );

    case 'coding-blocks':
      return (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-violet-200 bg-violet-50/70 p-4 text-xs font-extrabold">
          <span className="rounded-lg border border-sky-300 bg-white px-3 py-2 text-sky-900">
            1. Move Forward ⬆️
          </span>
          <span className="text-slate-400">→</span>
          <span className="rounded-lg border border-amber-300 bg-white px-3 py-2 text-amber-900">
            2. Turn Right ↪️
          </span>
          <span className="text-slate-400">→</span>
          <span className="rounded-lg border border-emerald-300 bg-white px-3 py-2 text-emerald-900">
            3. Repeat 3x 🔁
          </span>
        </div>
      );

    case 'sudoku-logic':
      return (
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="grid grid-cols-4 gap-px border-2 border-slate-900 bg-slate-900 w-32 h-32 rounded-lg overflow-hidden text-xs font-extrabold">
            {[1, 2, 3, 4, 3, 4, 1, 2, 2, 1, 4, 3, 4, 3, 2, 1].map((n, i) => (
              <div
                key={i}
                className="bg-white flex items-center justify-center text-slate-900"
              >
                {n}
              </div>
            ))}
          </div>
          <div className="text-xs sm:text-sm font-semibold text-slate-700 max-w-xs">
            Every row, column, and bold box contains each number or icon exactly once!
          </div>
        </div>
      );

    case 'puzzle-grid':
      return (
        <div className="mt-4 grid grid-cols-3 gap-1 w-36 h-36 rounded-xl border-2 border-indigo-300 bg-indigo-100 p-1">
          {Array.from({ length: 9 }, (_, i) => (
            <div
              key={i}
              className="rounded-md bg-white flex items-center justify-center text-xs font-extrabold text-indigo-800"
            >
              Tile {i + 1}
            </div>
          ))}
        </div>
      );
  }
};
