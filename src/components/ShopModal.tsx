import React from 'react';
import {Check, Coins, Lightbulb, ShoppingBag, Unlock, X} from 'lucide-react';
import {TOTAL_LEVELS} from '../game/levels';
import {HINT_PACK_3_COST, HINT_PACK_8_COST, UNLOCK_ALL_COST} from '../game/storage';
import {PlayerProgress} from '../game/types';

interface ShopModalProps {
  progress: PlayerProgress;
  onBuyHints: (count: number, cost: number) => void;
  onUnlockAll: (cost: number) => void;
  onClose: () => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  progress,
  onBuyHints,
  onUnlockAll,
  onClose,
}) => {
  const allUnlocked = progress.settings.unlockAllStages;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[2rem] p-6 shadow-2xl border-2 border-amber-200 animate-pop-in">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-slate-900 text-2xl leading-tight">
                Coin Shop
              </h2>
              <p className="text-xs font-bold text-slate-500">
                Your balance:{' '}
                <span className="text-amber-600 tabular-nums">{progress.coins} coins</span>
                {' · '}
                <span className="text-blue-600 tabular-nums">{progress.hints} hints</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
            aria-label="Close shop"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {/* 3 Hints Pack */}
          <div className="rounded-2xl bg-sky-50/70 border border-sky-200 p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-sky-500 text-white flex items-center justify-center shrink-0">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 text-base">3 Hints Pack</h3>
                <p className="text-xs font-semibold text-slate-500">Save coins vs single hints</p>
              </div>
            </div>
            <button
              type="button"
              disabled={progress.coins < HINT_PACK_3_COST}
              onClick={() => onBuyHints(3, HINT_PACK_3_COST)}
              className="btn-tactile btn-amber px-4 py-2 rounded-xl text-white font-display font-bold text-sm flex items-center gap-1 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>{HINT_PACK_3_COST}</span>
            </button>
          </div>

          {/* 8 Hints Mega Pack */}
          <div className="rounded-2xl bg-violet-50/70 border border-violet-200 p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-violet-600 text-white flex items-center justify-center shrink-0">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 text-base">8 Hints Bundle</h3>
                <p className="text-xs font-semibold text-slate-500">Best value for Hard & Expert</p>
              </div>
            </div>
            <button
              type="button"
              disabled={progress.coins < HINT_PACK_8_COST}
              onClick={() => onBuyHints(8, HINT_PACK_8_COST)}
              className="btn-tactile btn-amber px-4 py-2 rounded-xl text-white font-display font-bold text-sm flex items-center gap-1 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>{HINT_PACK_8_COST}</span>
            </button>
          </div>

          {/* Unlock All 216 Stages */}
          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                {allUnlocked ? <Check className="w-6 h-6 stroke-[3]" /> : <Unlock className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 text-base">
                  All {TOTAL_LEVELS} Stages
                </h3>
                <p className="text-xs font-semibold text-slate-500">
                  {allUnlocked
                    ? 'Every stage is unlocked!'
                    : 'Open Cars, Birds, Homes, Dragons & all stages'}
                </p>
              </div>
            </div>
            {allUnlocked ? (
              <span className="text-xs font-extrabold text-emerald-700 whitespace-nowrap">Owned</span>
            ) : (
              <button
                type="button"
                disabled={progress.coins < UNLOCK_ALL_COST}
                onClick={() => onUnlockAll(UNLOCK_ALL_COST)}
                className="btn-tactile btn-emerald px-4 py-2 rounded-xl text-white font-display font-bold text-sm flex items-center gap-1 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
              >
                <Coins className="w-3.5 h-3.5" />
                <span>{UNLOCK_ALL_COST}</span>
              </button>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 btn-tactile btn-surface w-full py-2.5 rounded-2xl text-slate-700 font-display font-semibold cursor-pointer"
        >
          Close Shop
        </button>
      </div>
    </div>
  );
};
