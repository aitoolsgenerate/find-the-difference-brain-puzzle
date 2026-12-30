import React from 'react';
import {ArrowRight, Award, Coins, Home, RotateCcw, Star} from 'lucide-react';
import {TOTAL_LEVELS} from '../game/levels';
import {ConfettiBurst} from './ConfettiBurst';
import {WinResult} from './GameView';

interface VictoryModalProps {
  result: WinResult;
  newAchievementCount: number;
  onNextLevel: () => void;
  onReplay: () => void;
  onHome: () => void;
  onOpenAchievements: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  result,
  newAchievementCount,
  onNextLevel,
  onReplay,
  onHome,
  onOpenAchievements,
}) => {
  const hasNext = !result.level.isDaily && result.level.id < TOTAL_LEVELS;
  const starBonus = result.stars * 15;
  const hintlessBonus = result.hintsUsed === 0 ? 25 : 0;

  const mins = Math.floor(result.elapsedSec / 60);
  const secs = result.elapsedSec % 60;
  const timeText = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;

  return (
    <>
      <ConfettiBurst active />
      <div className="fixed inset-0 z-[75] bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-[2.25rem] p-6 sm:p-7 shadow-2xl border-2 border-amber-200 text-center animate-pop-in">
          <p className="text-sm font-extrabold text-emerald-600 tracking-wide">
            Congratulations!
          </p>
          <h2 className="font-display font-bold text-slate-900 text-3xl mt-0.5">
            Level Completed
          </h2>
          <p className="text-sm font-bold text-slate-500 mt-1">
            {result.level.isDaily ? result.level.title : `Level ${result.level.id}: ${result.level.title}`}
          </p>

          {/* Animated stars reveal */}
          <div className="flex items-center justify-center gap-3 my-5">
            {[1, 2, 3].map((s, idx) => {
              const earned = result.stars >= s;
              return (
                <div
                  key={s}
                  className={earned ? 'animate-star-burst' : 'opacity-40'}
                  style={{animationDelay: `${idx * 140}ms`}}
                >
                  <Star
                    className={`${
                      s === 2 ? 'w-16 h-16 -mt-2' : 'w-12 h-12'
                    } ${
                      earned
                        ? 'text-amber-400 fill-amber-400 drop-shadow-md'
                        : 'text-slate-300 fill-slate-100'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Rewards breakdown */}
          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between font-bold text-slate-700">
              <span>Clear Time</span>
              <span className="tabular-nums">{timeText}</span>
            </div>
            <div className="flex items-center justify-between font-bold text-slate-700">
              <span>Level Reward</span>
              <span className="tabular-nums text-amber-600">+{result.level.rewardCoins}</span>
            </div>
            <div className="flex items-center justify-between font-bold text-slate-700">
              <span>Star Bonus ({result.stars}★)</span>
              <span className="tabular-nums text-amber-600">+{starBonus}</span>
            </div>
            {hintlessBonus > 0 && (
              <div className="flex items-center justify-between font-bold text-emerald-700">
                <span>No Hints Bonus</span>
                <span className="tabular-nums">+{hintlessBonus}</span>
              </div>
            )}
            <div className="border-t border-amber-200 pt-2 mt-1 flex items-center justify-between font-display font-bold text-slate-900 text-lg">
              <span>Total Earned</span>
              <span className="flex items-center gap-1.5 text-amber-600 tabular-nums">
                <Coins className="w-5 h-5" /> +{result.coinsEarned}
              </span>
            </div>
          </div>

          {newAchievementCount > 0 && (
            <button
              type="button"
              onClick={onOpenAchievements}
              className="mt-3 w-full py-2.5 px-4 rounded-2xl bg-violet-50 border border-violet-200 text-violet-700 font-display font-bold text-sm flex items-center justify-center gap-2 cursor-pointer hover:bg-violet-100"
            >
              <Award className="w-4 h-4" />
              <span>
                {newAchievementCount} new {newAchievementCount === 1 ? 'badge' : 'badges'} ready to claim!
              </span>
            </button>
          )}

          {/* Action buttons */}
          <div className="mt-5 flex flex-col gap-2.5">
            {hasNext ? (
              <button
                type="button"
                onClick={onNextLevel}
                className="btn-tactile btn-emerald w-full py-3.5 rounded-2xl text-white font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Next Level</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onHome}
                className="btn-tactile btn-emerald w-full py-3.5 rounded-2xl text-white font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <Home className="w-5 h-5" />
                <span>Back to Home</span>
              </button>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onReplay}
                className="btn-tactile btn-blue py-3 rounded-2xl text-white font-display font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Replay</span>
              </button>
              <button
                type="button"
                onClick={onHome}
                className="btn-tactile btn-surface py-3 rounded-2xl text-slate-700 font-display font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Home</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
