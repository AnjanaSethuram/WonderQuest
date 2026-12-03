import React, { useCallback, useEffect, useState } from 'react';
import {
  BriefcaseMedical,
  Building2,
  CheckCircle2,
  Flame,
  Mail,
  Rocket,
  Shield,
  Sun,
  Trees,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import type { ActiveAge } from '../../types/curriculum';
import { GameShell } from './GameShell';

interface GameProps {
  age: ActiveAge;
  onWin: () => void;
}

/* -------------------------------------------------------------------------- */
/* 1. SEASON WHEEL MATCHER (Seasons)                                          */
/* -------------------------------------------------------------------------- */
type SeasonName = 'Summer' | 'Monsoon' | 'Autumn' | 'Winter' | 'Spring';

interface SeasonClue {
  id: string;
  clue: string;
  season: SeasonName;
}

const SEASON_CLUES: Record<ActiveAge, SeasonClue[]> = {
  6: [
    { id: 's1', clue: 'Sweet yellow mangoes & bright sun', season: 'Summer' },
    { id: 's2', clue: 'Rain puddles & colorful umbrellas', season: 'Monsoon' },
    { id: 's3', clue: 'Dry orange leaves drifting down', season: 'Autumn' },
    { id: 's4', clue: 'Cozy blankets & steaming hot soup', season: 'Winter' },
    { id: 's5', clue: 'Blooming flowers & dancing butterflies', season: 'Spring' },
  ],
  7: [
    { id: 's1', clue: 'Long daylight hours & cold watermelon', season: 'Summer' },
    { id: 's2', clue: 'Peacocks dancing & rice fields watering', season: 'Monsoon' },
    { id: 's3', clue: 'Trees shedding leaves to save water', season: 'Autumn' },
    { id: 's4', clue: 'Migrating birds & chilly morning mist', season: 'Winter' },
    { id: 's5', clue: 'Fresh green buds waking on branches', season: 'Spring' },
  ],
  8: [
    { id: 's1', clue: 'Hemisphere tilts directly toward the Sun', season: 'Summer' },
    { id: 's2', clue: 'Warm ocean winds bring moisture inland', season: 'Monsoon' },
    { id: 's3', clue: 'Harvesting crisp autumn crops before frost', season: 'Autumn' },
    { id: 's4', clue: 'Hemisphere tilts away -> shortest days', season: 'Winter' },
    { id: 's5', clue: 'Pollination season with mild rising warmth', season: 'Spring' },
  ],
};

const SEASON_CARDS: { name: SeasonName; color: string; desc: string }[] = [
  { name: 'Summer', color: 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900', desc: 'Hot & sunny' },
  { name: 'Monsoon', color: 'border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-900', desc: 'Rainy & fresh' },
  { name: 'Autumn', color: 'border-orange-300 bg-orange-50 hover:bg-orange-100 text-orange-900', desc: 'Falling leaves' },
  { name: 'Winter', color: 'border-indigo-300 bg-indigo-50 hover:bg-indigo-100 text-indigo-900', desc: 'Cold & cozy' },
  { name: 'Spring', color: 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900', desc: 'Blooming buds' },
];

export const SeasonWheelGame: React.FC<GameProps> = ({ age, onWin }) => {
  const { playFx } = useProgress();
  const [clues, setClues] = useState<SeasonClue[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [matchedCount, setMatchedCount] = useState(0);
  const [message, setMessage] = useState('Drag a clue card onto the matching season, or tap a clue then tap its season!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    const shuffled = [...SEASON_CLUES[age]].sort(() => Math.random() - 0.5);
    setClues(shuffled);
    setSelectedId(shuffled[0]?.id ?? null);
    setMatchedCount(0);
    setMessage('Drag a clue card onto the matching season, or tap a clue then tap its season!');
    setStatus('playing');
  }, [age]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleDropSeason = (clueId: string, season: SeasonName) => {
    const found = clues.find((c) => c.id === clueId);
    if (!found) return;
    if (found.season === season) {
      playFx('success');
      const remaining = clues.filter((c) => c.id !== clueId);
      setClues(remaining);
      setMatchedCount((m) => m + 1);
      setSelectedId(remaining[0]?.id ?? null);
      setMessage(`Yes! "${found.clue}" belongs to ${season}!`);
      if (remaining.length === 0) {
        setStatus('won');
        onWin();
      }
    } else {
      playFx('error');
      setMessage(`Hmm, "${found.clue}" happens in a different season. Try again!`);
    }
  };

  return (
    <GameShell
      title="Season Wheel Matcher"
      instructions="Match all 5 seasonal clues to Summer, Monsoon, Autumn, Winter, or Spring."
      roundLabel={`${matchedCount}/5 Matched`}
      scoreValue={matchedCount * 20}
      status={status}
      winHeadline="Four-Season Explorer!"
      winSummary="You matched every weather clue and nature sign around the entire year!"
      onRestart={initGame}
    >
      <p className="mb-4 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700">
        {message}
      </p>

      <div className="mb-6 flex flex-wrap gap-3">
        {clues.map((c) => (
          <button
            key={c.id}
            type="button"
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('text/plain', c.id);
              setSelectedId(c.id);
            }}
            onClick={() => {
              playFx('click');
              setSelectedId(c.id);
            }}
            className={`rounded-xl border-2 px-4 py-3 text-sm font-bold transition-transform cursor-grab active:cursor-grabbing ${
              selectedId === c.id
                ? 'border-emerald-600 bg-emerald-600 text-white scale-[1.02]'
                : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400'
            }`}
          >
            {c.clue}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {SEASON_CARDS.map((s) => (
          <button
            key={s.name}
            type="button"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData('text/plain') || selectedId;
              if (id) handleDropSeason(id, s.name);
            }}
            onClick={() => {
              if (selectedId) handleDropSeason(selectedId, s.name);
            }}
            className={`flex min-h-[116px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-4 text-center transition-colors cursor-pointer ${s.color}`}
          >
            <span className="text-base font-extrabold">{s.name}</span>
            <span className="mt-1 text-xs opacity-80">{s.desc}</span>
            <span className="mt-2 text-xs font-bold underline">Drop / Tap</span>
          </button>
        ))}
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. DRESS-UP WEATHER EXPLORER (Clothes & Fabrics)                           */
/* -------------------------------------------------------------------------- */
interface Destination {
  id: string;
  place: string;
  weather: string;
  neededHead: string;
  neededBody: string;
  neededFeet: string;
}

const DESTINATIONS: Destination[] = [
  {
    id: 'snow',
    place: 'Snowy Mountain Peak',
    weather: 'Freezing wind and falling snow (-2°C)',
    neededHead: 'Woollen Beanie',
    neededBody: 'Thick Wool Sweater',
    neededFeet: 'Fur Snow Boots',
  },
  {
    id: 'rain',
    place: 'Monsoon Forest Trail',
    weather: 'Heavy pouring rain and puddles',
    neededHead: 'Waterproof Rain Hat',
    neededBody: 'Nylon Raincoat',
    neededFeet: 'Rubber Gumboots',
  },
  {
    id: 'beach',
    place: 'Sunny Tropical Beach',
    weather: 'Bright blazing sunshine (36°C)',
    neededHead: 'Wide Sun Hat',
    neededBody: 'Light Cotton T-Shirt',
    neededFeet: 'Open Sandals',
  },
];

const GEAR_OPTIONS = {
  head: ['Woollen Beanie', 'Waterproof Rain Hat', 'Wide Sun Hat'],
  body: ['Thick Wool Sweater', 'Nylon Raincoat', 'Light Cotton T-Shirt'],
  feet: ['Fur Snow Boots', 'Rubber Gumboots', 'Open Sandals'],
};

export const DressUpWeatherGame: React.FC<GameProps> = ({ onWin }) => {
  const { playFx } = useProgress();
  const [roundIdx, setRoundIdx] = useState(0);
  const [head, setHead] = useState<string>('');
  const [body, setBody] = useState<string>('');
  const [feet, setFeet] = useState<string>('');
  const [feedback, setFeedback] = useState('Dress your explorer for the weather using tap or drag!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setRoundIdx(0);
    setHead('');
    setBody('');
    setFeet('');
    setFeedback('Dress your explorer for the weather using tap or drag!');
    setStatus('playing');
  }, []);

  const dest = DESTINATIONS[roundIdx];

  const assignItem = (slot: 'head' | 'body' | 'feet', item: string) => {
    playFx('click');
    if (slot === 'head') setHead(item);
    if (slot === 'body') setBody(item);
    if (slot === 'feet') setFeet(item);
  };

  const checkOutfit = () => {
    if (
      head === dest.neededHead &&
      body === dest.neededBody &&
      feet === dest.neededFeet
    ) {
      playFx('success');
      if (roundIdx + 1 >= DESTINATIONS.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback(`Perfect outfit for ${dest.place}! Packing for the next trip!`);
        setRoundIdx((r) => r + 1);
        setHead('');
        setBody('');
        setFeet('');
      }
    } else {
      playFx('error');
      setFeedback(`Check the weather: "${dest.weather}". Pick matching fabrics!`);
    }
  };

  return (
    <GameShell
      title="Dress-Up Weather Explorer"
      instructions="Choose or drag the right hat, top, and shoes for each destination’s climate."
      roundLabel={`Destination ${roundIdx + 1} of ${DESTINATIONS.length}`}
      scoreValue={roundIdx * 100}
      status={status}
      winHeadline="All-Weather Wardrobe Pro!"
      winSummary="You dressed your explorer safely in cotton, wool, and waterproof gear for every climate!"
      onRestart={initGame}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const raw = e.dataTransfer.getData('text/plain');
            const [slot, item] = raw.split('::');
            if (slot === 'head' || slot === 'body' || slot === 'feet') {
              assignItem(slot, item);
            }
          }}
          className="rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/70 p-5 flex flex-col justify-between"
        >
          <div>
            <div className="text-xs font-bold text-sky-800">Destination</div>
            <h4 className="mt-1 text-2xl font-extrabold text-slate-900">{dest.place}</h4>
            <p className="mt-1 text-sm text-slate-700">{dest.weather}</p>
          </div>

          <div className="my-5 space-y-2.5">
            {[
              { label: 'Headwear', value: head },
              { label: 'Body Fabric', value: body },
              { label: 'Footwear', value: feet },
            ].map((slot) => (
              <div
                key={slot.label}
                className="flex items-center justify-between rounded-xl border border-sky-200 bg-white px-4 py-3 text-sm"
              >
                <span className="font-semibold text-slate-500">{slot.label}</span>
                <span className="font-bold text-slate-900">
                  {slot.value || 'Choose on right'}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs font-medium text-slate-700">{feedback}</p>
        </div>

        <div className="space-y-4">
          {(['head', 'body', 'feet'] as const).map((slotKey) => (
            <div key={slotKey}>
              <div className="mb-1.5 text-xs font-bold text-slate-500 uppercase tracking-wide">
                {slotKey === 'head' ? '1. Pick Headwear' : slotKey === 'body' ? '2. Pick Outfit Fabric' : '3. Pick Footwear'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {GEAR_OPTIONS[slotKey].map((item) => {
                  const active =
                    (slotKey === 'head' && head === item) ||
                    (slotKey === 'body' && body === item) ||
                    (slotKey === 'feet' && feet === item);
                  return (
                    <button
                      key={item}
                      type="button"
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData('text/plain', `${slotKey}::${item}`)}
                      onClick={() => assignItem(slotKey, item)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={checkOutfit}
            disabled={!head || !body || !feet}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            Ready to Explore!
          </button>
        </div>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. EMERGENCY & HELPER DISPATCH (My Neighbourhood)                          */
/* -------------------------------------------------------------------------- */
interface DispatchMission {
  id: string;
  callText: string;
  targetPlace: string;
  helperId: string;
}

const HELPER_UNITS = [
  { id: 'fire', label: 'Fire Truck (Firefighter)', Icon: Flame, color: 'bg-rose-50 border-rose-300 text-rose-800' },
  { id: 'ambulance', label: 'Ambulance (Doctor)', Icon: BriefcaseMedical, color: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
  { id: 'mail', label: 'Mail Van (Postman)', Icon: Mail, color: 'bg-amber-50 border-amber-300 text-amber-800' },
  { id: 'police', label: 'Patrol Car (Police)', Icon: Shield, color: 'bg-blue-50 border-blue-300 text-blue-800' },
];

const DISPATCH_MISSIONS: DispatchMission[] = [
  { id: 'm1', callText: 'Smoke spotted at the old bakery oven!', targetPlace: 'Fire Station -> Bakery', helperId: 'fire' },
  { id: 'm2', callText: 'A cyclist sprained an ankle in the park!', targetPlace: 'City Hospital', helperId: 'ambulance' },
  { id: 'm3', callText: 'Fifty birthday cards need sorting and delivery!', targetPlace: 'Post Office', helperId: 'mail' },
  { id: 'm4', callText: 'Traffic lights stopped near school crossing!', targetPlace: 'Police Station', helperId: 'police' },
];

export const HelperDispatchGame: React.FC<GameProps> = ({ onWin }) => {
  const { playFx } = useProgress();
  const [idx, setIdx] = useState(0);
  const [selectedHelper, setSelectedHelper] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('Drag or tap the right community helper to send them to the mission!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setIdx(0);
    setSelectedHelper(null);
    setFeedback('Drag or tap the right community helper to send them to the mission!');
    setStatus('playing');
  }, []);

  const mission = DISPATCH_MISSIONS[idx];

  const dispatchHelper = (helperId: string) => {
    if (helperId === mission.helperId) {
      playFx('success');
      if (idx + 1 >= DISPATCH_MISSIONS.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback(`Dispatched to ${mission.targetPlace}! Next call coming in...`);
        setIdx((i) => i + 1);
        setSelectedHelper(null);
      }
    } else {
      playFx('error');
      setFeedback('Wrong vehicle for this call! Read the neighborhood alert carefully.');
    }
  };

  return (
    <GameShell
      title="Emergency & Helper Dispatch"
      instructions="Send the right community helper vehicle to each neighborhood location."
      roundLabel={`Call ${idx + 1} of ${DISPATCH_MISSIONS.length}`}
      scoreValue={idx * 25}
      status={status}
      winHeadline="Neighborhood Hero!"
      winSummary="You dispatched every community helper to the exact right place!"
      onRestart={initGame}
    >
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const id = e.dataTransfer.getData('text/plain') || selectedHelper;
          if (id) dispatchHelper(id);
        }}
        className="rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50/70 p-6 text-center"
      >
        <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-800">
          <Building2 className="h-4 w-4" />
          <span>Destination: {mission.targetPlace}</span>
        </div>
        <p className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
          “{mission.callText}”
        </p>
        <p className="mt-2 text-sm text-slate-600">{feedback}</p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {HELPER_UNITS.map(({ id, label, Icon, color }) => (
          <button
            key={id}
            type="button"
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('text/plain', id);
              setSelectedHelper(id);
            }}
            onClick={() => dispatchHelper(id)}
            className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left font-bold transition-transform hover:scale-[1.01] cursor-pointer ${color}`}
          >
            <Icon className="h-6 w-6 shrink-0" />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. PLANET ORBIT EXPLORER (Solar System)                                    */
/* -------------------------------------------------------------------------- */
const PLANET_ORDER = [
  { name: 'Mercury', fact: 'Closest & smallest planet', color: 'bg-stone-500' },
  { name: 'Venus', fact: 'Hottest planet with thick clouds', color: 'bg-amber-400' },
  { name: 'Earth', fact: 'Our blue home planet', color: 'bg-blue-500' },
  { name: 'Mars', fact: 'The rusty Red Planet', color: 'bg-rose-500' },
  { name: 'Jupiter', fact: 'Largest planet with Giant Red Spot', color: 'bg-orange-400' },
  { name: 'Saturn', fact: 'Famous for bright icy rings', color: 'bg-yellow-500' },
  { name: 'Uranus', fact: 'Spins tilted on its side', color: 'bg-cyan-400' },
  { name: 'Neptune', fact: 'Windiest icy blue giant', color: 'bg-indigo-600' },
];

export const PlanetOrbitGame: React.FC<GameProps> = ({ onWin }) => {
  const { playFx } = useProgress();
  const [placed, setPlaced] = useState<(string | null)[]>(Array(8).fill(null));
  const [bank, setBank] = useState<string[]>([]);
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('Place all 8 planets in order from Orbit 1 (closest to the Sun) to Orbit 8!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setPlaced(Array(8).fill(null));
    const shuffled = PLANET_ORDER.map((p) => p.name).sort(() => Math.random() - 0.5);
    setBank(shuffled);
    setSelectedPlanet(shuffled[0] ?? null);
    setFeedback('Drag or tap each planet into its correct orbit number (1 to 8 from the Sun)!');
    setStatus('playing');
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const placeInOrbit = (planetName: string, orbitIdx: number) => {
    const expected = PLANET_ORDER[orbitIdx].name;
    if (planetName === expected) {
      playFx('success');
      const nextPlaced = [...placed];
      nextPlaced[orbitIdx] = planetName;
      setPlaced(nextPlaced);
      const remaining = bank.filter((p) => p !== planetName);
      setBank(remaining);
      setSelectedPlanet(remaining[0] ?? null);
      setFeedback(`Spot on! ${planetName} is Orbit #${orbitIdx + 1} (${PLANET_ORDER[orbitIdx].fact})!`);
      if (remaining.length === 0) {
        setStatus('won');
        onWin();
      }
    } else {
      playFx('error');
      setFeedback(`Not Orbit #${orbitIdx + 1}! Remember: "My Very Educated Mother Just Served Us Noodles."`);
    }
  };

  return (
    <GameShell
      title="Planet Orbit Explorer"
      instructions="Drag or tap each planet into its exact orbit slot from the Sun (1 = Closest, 8 = Farthest)."
      roundLabel={`${8 - bank.length}/8 Planets Placed`}
      scoreValue={(8 - bank.length) * 25}
      status={status}
      winHeadline="Master Space Navigator!"
      winSummary="You lined up all 8 planets in perfect orbital order around the Sun!"
      onRestart={initGame}
    >
      <p className="mb-4 rounded-xl bg-slate-900 text-amber-200 px-4 py-2.5 text-sm font-medium">
        {feedback}
      </p>

      <div className="mb-5 flex flex-wrap gap-2">
        {bank.map((planet) => {
          const info = PLANET_ORDER.find((p) => p.name === planet)!;
          return (
            <button
              key={planet}
              type="button"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', planet);
                setSelectedPlanet(planet);
              }}
              onClick={() => {
                playFx('click');
                setSelectedPlanet(planet);
              }}
              className={`inline-flex items-center gap-2 rounded-xl border-2 px-3.5 py-2 text-sm font-bold transition-transform cursor-grab ${
                selectedPlanet === planet
                  ? 'border-indigo-600 bg-indigo-600 text-white scale-105'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400'
              }`}
            >
              <span className={`h-3.5 w-3.5 rounded-full ${info.color}`} />
              {planet}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-slate-950 p-4 sm:p-5 text-white">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-slate-950">
            <Sun className="h-6 w-6" />
          </div>
          <div>
            <div className="text-sm font-bold text-amber-300">The Sun (Center Star)</div>
            <div className="text-xs text-slate-400">Holds all 8 planets with gravity</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {PLANET_ORDER.map((slot, idx) => {
            const filled = placed[idx];
            return (
              <button
                key={slot.name}
                type="button"
                disabled={Boolean(filled)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const p = e.dataTransfer.getData('text/plain') || selectedPlanet;
                  if (p) placeInOrbit(p, idx);
                }}
                onClick={() => {
                  if (selectedPlanet && !filled) placeInOrbit(selectedPlanet, idx);
                }}
                className={`flex min-h-[82px] flex-col items-start justify-between rounded-xl border p-3 text-left transition-colors ${
                  filled
                    ? 'border-emerald-400 bg-emerald-950/60 text-emerald-100'
                    : 'border-dashed border-slate-600 bg-slate-900 hover:border-amber-400 cursor-pointer'
                }`}
              >
                <span className="text-xs font-mono text-slate-400 tabular-nums">
                  Orbit #{idx + 1}
                </span>
                {filled ? (
                  <span className="flex items-center gap-2 text-sm font-bold text-white">
                    <span className={`h-3.5 w-3.5 rounded-full ${slot.color}`} />
                    {filled}
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-amber-300">Drop / Tap planet</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. STONE AGE SURVIVAL QUEST (Early Humans)                                 */
/* -------------------------------------------------------------------------- */
interface SurvivalQuest {
  challenge: string;
  correctTool: string;
  hint: string;
  options: { id: string; label: string; detail: string }[];
}

const SURVIVAL_QUESTS: SurvivalQuest[] = [
  {
    challenge: 'Night is falling, it is freezing cold, and wolves are prowling near camp!',
    correctTool: 'flint-fire',
    hint: 'Strike flint stones together to create light and warmth!',
    options: [
      { id: 'flint-fire', label: 'Strike Flint Stones for Fire', detail: 'Gives warmth, light & safety' },
      { id: 'leaf-fan', label: 'Wave Green Leaves', detail: 'Cools the air down' },
      { id: 'mud-ball', label: 'Throw Mud Balls', detail: 'Gets messy fast' },
    ],
  },
  {
    challenge: 'A heavy thunderstorm is coming and the tribe needs dry shelter right away!',
    correctTool: 'rock-cave',
    hint: 'Look for a natural shelter already built into the hillside!',
    options: [
      { id: 'open-field', label: 'Sleep in an Open Field', detail: 'Wet and windy' },
      { id: 'rock-cave', label: 'Shelter Inside a Sturdy Cave', detail: 'Dry & blocks wind and rain' },
      { id: 'sand-pile', label: 'Sit on a Sandpile', detail: 'Washes away in rain' },
    ],
  },
  {
    challenge: 'The tribe harvested extra wild wheat and needs to store it safely near the river!',
    correctTool: 'clay-pot',
    hint: 'Bake river clay to keep grain dry and pest-free!',
    options: [
      { id: 'clay-pot', label: 'Bake Clay Storage Pots', detail: 'Stores grain & water safely' },
      { id: 'paper-bag', label: 'Use Thin Tree Bark', detail: 'Tears easily when wet' },
      { id: 'leave-outside', label: 'Leave Grain on Dirt', detail: 'Birds will eat it' },
    ],
  },
  {
    challenge: 'Your village needs to haul heavy logs and grain sacks across the valley!',
    correctTool: 'wood-wheel',
    hint: 'Think of rolling logs—what invention makes hauling easy?',
    options: [
      { id: 'wood-wheel', label: 'Build a Wooden Wheel Cart', detail: 'Rolls heavy loads smoothly' },
      { id: 'stone-pillow', label: 'Carry One Pebble at a Time', detail: 'Takes forever' },
      { id: 'ice-block', label: 'Slide on Melting Ice', detail: 'Melts in the sun' },
    ],
  },
];

export const StoneAgeQuestGame: React.FC<GameProps> = ({ onWin }) => {
  const { playFx } = useProgress();
  const [step, setStep] = useState(0);
  const [feedback, setFeedback] = useState('Choose or drag the smartest Stone Age survival solution!');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const initGame = useCallback(() => {
    setStep(0);
    setFeedback('Choose or drag the smartest Stone Age survival solution!');
    setStatus('playing');
  }, []);

  const quest = SURVIVAL_QUESTS[step];

  const chooseSolution = (optionId: string) => {
    if (optionId === quest.correctTool) {
      playFx('success');
      if (step + 1 >= SURVIVAL_QUESTS.length) {
        setStatus('won');
        onWin();
      } else {
        setFeedback('Brilliant survival choice! Your tribe grows stronger!');
        setStep((s) => s + 1);
      }
    } else {
      playFx('error');
      setFeedback(`Not quite! Tip: ${quest.hint}`);
    }
  };

  return (
    <GameShell
      title="Stone Age Survival Quest"
      instructions="Help your early human tribe thrive by dragging or tapping the smartest discovery for each challenge."
      roundLabel={`Quest ${step + 1} of ${SURVIVAL_QUESTS.length}`}
      scoreValue={step * 25}
      status={status}
      winHeadline="Tribe Leader!"
      winSummary="From fire to caves, clay pots, and the wheel—your tribe mastered early human history!"
      onRestart={initGame}
    >
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const id = e.dataTransfer.getData('text/plain');
          if (id) chooseSolution(id);
        }}
        className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/70 p-6"
      >
        <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-900">
          <Trees className="h-4 w-4" />
          <span>Tribe Challenge #{step + 1}</span>
        </div>
        <p className="mt-2 text-lg sm:text-xl font-bold text-slate-900">{quest.challenge}</p>
        <p className="mt-2 text-sm text-slate-700">{feedback}</p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {quest.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', opt.id)}
            onClick={() => chooseSolution(opt.id)}
            className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-amber-500 hover:bg-amber-50 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 text-base font-bold text-slate-900">
              <Rocket className="h-4 w-4 text-amber-600 shrink-0" />
              {opt.label}
            </span>
            <span className="mt-1 text-xs text-slate-600">{opt.detail}</span>
          </button>
        ))}
      </div>
    </GameShell>
  );
};
