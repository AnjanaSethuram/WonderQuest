import React from 'react';
import { Check, Lock, Sparkles, Star, X } from 'lucide-react';
import {
  ACCESSORY_CATALOG,
  MASCOT_CATALOG,
  useProgress,
} from '../context/ProgressContext';
import { MascotAvatar } from './MascotAvatar';

interface CustomizeBuddyModalProps {
  onClose: () => void;
}

export const CustomizeBuddyModal: React.FC<CustomizeBuddyModalProps> = ({ onClose }) => {
  const {
    progress,
    totalStars,
    availableStars,
    selectMascot,
    unlockAccessory,
    toggleEquipAccessory,
    playFx,
  } = useProgress();

  const activeMascot =
    MASCOT_CATALOG.find((m) => m.id === progress.selectedMascot) ?? MASCOT_CATALOG[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customize Buddy"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl rounded-3xl bg-white p-6 sm:p-8 shadow-xl max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Customize Buddy"
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Preview Banner */}
        <div className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5">
          <div className="animate-float rounded-2xl bg-white p-2 border border-indigo-100 shadow-sm">
            <MascotAvatar
              mascotId={progress.selectedMascot}
              equippedAccessories={progress.equippedAccessories}
              size="lg"
            />
          </div>
          <div className="text-center sm:text-left">
            <div className="text-xs font-bold text-indigo-700">Your Learning Companion</div>
            <h2 className="mt-0.5 text-2xl font-extrabold text-slate-900">
              {activeMascot.name}
            </h2>
            <p className="text-sm text-slate-600">{activeMascot.tagline}</p>
            <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-sm font-bold tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                Available to Spend: {availableStars} Stars
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-600">Total Earned: {totalStars} Stars</span>
            </div>
          </div>
        </div>

        {/* Choose Companion */}
        <div className="mt-6">
          <h3 className="text-base font-extrabold text-slate-900">
            1. Choose Your Companion
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {MASCOT_CATALOG.map((m) => {
              const selected = progress.selectedMascot === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    playFx('click');
                    selectMascot(m.id);
                  }}
                  className={`flex flex-col items-center rounded-2xl border-2 p-3 text-center transition-all cursor-pointer ${
                    selected
                      ? 'border-indigo-600 bg-indigo-50 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-indigo-300'
                  }`}
                >
                  <MascotAvatar mascotId={m.id} equippedAccessories={[]} size="md" />
                  <span className="mt-2 text-sm font-extrabold text-slate-900">
                    {m.name}
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-slate-500">
                    {selected ? 'Selected' : 'Tap to pick'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accessory Shop & Wardrobe */}
        <div className="mt-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-slate-900">
              2. Unlock & Equip Accessories
            </h3>
            <span className="text-xs font-semibold text-slate-500">
              Earn stars in Practice Quizzes to unlock new gear!
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ACCESSORY_CATALOG.map((item) => {
              const isUnlocked = progress.unlockedAccessories.includes(item.id);
              const isEquipped = progress.equippedAccessories.includes(item.id);
              const canAfford = availableStars >= item.starCost;

              return (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
                    isEquipped
                      ? 'border-emerald-300 bg-emerald-50/60'
                      : isUnlocked
                      ? 'border-slate-200 bg-white'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-slate-900">
                        {item.name}
                      </span>
                      {!isUnlocked && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 tabular-nums">
                          <Lock className="h-3 w-3" />
                          {item.starCost} ★
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">{item.description}</p>
                  </div>

                  {isUnlocked ? (
                    <button
                      type="button"
                      onClick={() => {
                        playFx('click');
                        toggleEquipAccessory(item.id);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isEquipped
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'border border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                      }`}
                    >
                      {isEquipped ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Equipped
                        </>
                      ) : (
                        'Equip'
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => unlockAccessory(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                        canAfford
                          ? 'bg-amber-500 text-white hover:bg-amber-600 cursor-pointer'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Unlock ({item.starCost}★)
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
