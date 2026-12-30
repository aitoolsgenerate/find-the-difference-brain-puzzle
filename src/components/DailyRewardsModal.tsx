import React from 'react';
import {Check, Coins, Gift, Lightbulb, X} from 'lucide-react';
import {canClaimDailyReward, DAILY_REWARDS} from '../game/storage';
import {PlayerProgress} from '../game/types';

interface DailyRewardsModalProps {
  progress: PlayerProgress;
  onClaim: () => void;
  onClose: () => void;
}

export const DailyRewardsModal: React.FC<DailyRewardsModalProps> = ({
  progress,
  onClaim,
  onClose,
}) => {
  const claimable = canClaimDailyReward(progress);
  const currentDay = progress.daily.rewardDay; // 1..7

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-[2rem] p-6 shadow-2xl border-2 border-amber-200 animate-pop-in">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-slate-900 text-2xl leading-tight">
                Daily Rewards
              </h2>
              <p className="text-xs font-bold text-slate-500">
                Come back every day for bigger coin & hint bonuses!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
            aria-label="Close rewards"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 my-5">
          {DAILY_REWARDS.map((r) => {
            const isPast = r.day < currentDay;
            const isToday = r.day === currentDay;
            return (
              <div
                key={r.day}
                className={`rounded-2xl p-2.5 border-2 flex flex-col items-center justify-between text-center gap-1.5 ${
                  isToday && claimable
                    ? 'bg-amber-50 border-amber-400 shadow-sm scale-[1.03]'
                    : isPast || (isToday && !claimable)
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'bg-slate-50 border-slate-200'
                } ${r.day === 7 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <span className="text-[11px] font-extrabold text-slate-500">Day {r.day}</span>
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white shadow-xs">
                  {isPast || (isToday && !claimable) ? (
                    <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
                  ) : r.hints > 0 ? (
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                  ) : (
                    <Coins className="w-4 h-4 text-amber-500" />
                  )}
                </div>
                <span className="text-[11px] font-display font-bold text-slate-800 leading-tight tabular-nums">
                  {r.coins}
                  {r.hints > 0 ? ` +${r.hints}H` : ''}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            disabled={!claimable}
            onClick={onClaim}
            className="btn-tactile btn-amber w-full py-3.5 rounded-2xl text-white font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Gift className="w-5 h-5" />
            <span>
              {claimable
                ? `Claim Day ${currentDay} Bonus`
                : 'Already Claimed Today — See You Tomorrow!'}
            </span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="btn-tactile btn-surface w-full py-2.5 rounded-2xl text-slate-700 font-display font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
