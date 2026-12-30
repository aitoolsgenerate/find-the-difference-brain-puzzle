import React from 'react';
import {
  Award,
  Calendar,
  Check,
  Coins,
  Compass,
  Crown,
  Eye,
  Heart,
  Medal,
  Sparkles,
  Star,
  Target,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import {ACHIEVEMENTS, getAchievementCurrentValue} from '../game/storage';
import {AchievementDef, PlayerProgress} from '../game/types';

interface AchievementsModalProps {
  progress: PlayerProgress;
  onClaim: (id: string, rewardCoins: number) => void;
  onClose: () => void;
}

const renderIcon = (key: AchievementDef['iconKey']) => {
  const cls = 'w-6 h-6 text-white';
  switch (key) {
    case 'eye': return <Eye className={cls} />;
    case 'zap': return <Zap className={cls} />;
    case 'star': return <Star className={cls} />;
    case 'crown': return <Crown className={cls} />;
    case 'calendar': return <Calendar className={cls} />;
    case 'coins': return <Coins className={cls} />;
    case 'sparkles': return <Sparkles className={cls} />;
    case 'trophy': return <Trophy className={cls} />;
    case 'compass': return <Compass className={cls} />;
    case 'heart': return <Heart className={cls} />;
    case 'target': return <Target className={cls} />;
    case 'medal': return <Medal className={cls} />;
  }
};

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  progress,
  onClaim,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[86vh] bg-white rounded-[2rem] shadow-2xl border-2 border-slate-100 flex flex-col overflow-hidden animate-pop-in">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-slate-900 text-2xl leading-tight">
                Badges & Trophies
              </h2>
              <p className="text-xs font-bold text-slate-500">
                {progress.claimedAchievements.length}/{ACHIEVEMENTS.length} badges collected
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
            aria-label="Close achievements"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-soft p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ACHIEVEMENTS.map((ach) => {
            const current = getAchievementCurrentValue(ach.id, progress);
            const pct = Math.min(100, Math.round((current / ach.target) * 100));
            const unlocked = current >= ach.target;
            const claimed = progress.claimedAchievements.includes(ach.id);

            return (
              <div
                key={ach.id}
                className={`rounded-2xl p-4 border-2 flex flex-col gap-3 ${
                  claimed
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : unlocked
                      ? 'bg-amber-50/70 border-amber-300 shadow-xs'
                      : 'bg-slate-50/80 border-slate-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${
                      unlocked ? '' : 'opacity-45 grayscale'
                    }`}
                    style={{backgroundColor: ach.color}}
                  >
                    {renderIcon(ach.iconKey)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-slate-900 text-base leading-tight">
                      {ach.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5 leading-snug">
                      {ach.description}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1 tabular-nums">
                    <span>
                      {Math.min(current, ach.target)} / {ach.target}
                    </span>
                    <span className="text-amber-600">+{ach.rewardCoins} coins</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        unlocked ? 'bg-emerald-500' : 'bg-blue-500'
                      }`}
                      style={{width: `${pct}%`}}
                    />
                  </div>
                </div>

                {unlocked && !claimed && (
                  <button
                    type="button"
                    onClick={() => onClaim(ach.id, ach.rewardCoins)}
                    className="btn-tactile btn-amber w-full py-2 rounded-xl text-white font-display font-bold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Coins className="w-4 h-4" />
                    <span>Claim +{ach.rewardCoins} Coins</span>
                  </button>
                )}
                {claimed && (
                  <div className="text-xs font-extrabold text-emerald-700 flex items-center gap-1">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Claimed</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
