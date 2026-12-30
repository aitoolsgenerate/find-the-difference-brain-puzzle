import React, {useMemo, useState} from 'react';
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Coins,
  Lock,
  Search,
  ShoppingBag,
  Star,
  Unlock,
  X,
} from 'lucide-react';
import {
  ALL_CATEGORIES,
  ALL_LEVELS,
  CATEGORY_META,
  DIFFICULTY_META,
  FEATURED_NEW_CATEGORIES,
  TOTAL_LEVELS,
} from '../game/levels';
import {PuzzleScene} from '../game/sceneBuilder';
import {
  getCompletedCount,
  getTotalStars,
  isDailyChallengeDone,
  isLevelUnlocked,
  UNLOCK_LEVEL_COST_COINS,
} from '../game/storage';
import {Difficulty, LevelConfig, PictureCategory, PlayerProgress} from '../game/types';

interface LevelSelectViewProps {
  progress: PlayerProgress;
  dailyLevel: LevelConfig;
  initialCategory?: PictureCategory | 'all';
  onBack: () => void;
  onSelectLevel: (level: LevelConfig) => void;
  onUnlockWithCoins: (levelId: number) => void;
  onOpenShop: () => void;
}

type StatusFilter = 'all' | 'new' | 'unplayed' | 'completed';

export const LevelSelectView: React.FC<LevelSelectViewProps> = ({
  progress,
  dailyLevel,
  initialCategory = 'all',
  onBack,
  onSelectLevel,
  onUnlockWithCoins,
  onOpenShop,
}) => {
  const [diffFilter, setDiffFilter] = useState<Difficulty | 'all'>('all');
  const [catFilter, setCatFilter] = useState<PictureCategory | 'all'>(initialCategory);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [unlockTarget, setUnlockTarget] = useState<LevelConfig | null>(null);

  const diffCounts = useMemo(() => {
    const counts: Record<Difficulty, number> = {easy: 0, medium: 0, hard: 0, expert: 0};
    for (const lvl of ALL_LEVELS) counts[lvl.difficulty]++;
    return counts;
  }, []);

  const filteredLevels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_LEVELS.filter((lvl) => {
      if (diffFilter !== 'all' && lvl.difficulty !== diffFilter) return false;
      if (catFilter !== 'all' && lvl.category !== catFilter) return false;
      if (statusFilter === 'new' && !FEATURED_NEW_CATEGORIES.includes(lvl.category)) return false;
      if (statusFilter === 'completed' && !progress.levels[lvl.id]?.completed) return false;
      if (statusFilter === 'unplayed' && progress.levels[lvl.id]?.completed) return false;
      if (q) {
        const catLabel = CATEGORY_META[lvl.category].label.toLowerCase();
        if (
          !lvl.title.toLowerCase().includes(q) &&
          !catLabel.includes(q) &&
          !String(lvl.id).includes(q) &&
          !lvl.difficulty.includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [diffFilter, catFilter, statusFilter, searchQuery, progress.levels]);

  const completed = getCompletedCount(progress);
  const totalStars = getTotalStars(progress);
  const dailyDone = isDailyChallengeDone(progress);

  // Show featured new categories first in the horizontal filter bar
  const orderedCategories = useMemo(
    () => [
      ...FEATURED_NEW_CATEGORIES,
      ...ALL_CATEGORIES.filter((c) => !FEATURED_NEW_CATEGORIES.includes(c)),
    ],
    [],
  );

  const handleCardClick = (level: LevelConfig, unlocked: boolean) => {
    if (unlocked) {
      onSelectLevel(level);
    } else {
      setUnlockTarget(level);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/92 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="btn-tactile btn-surface w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 cursor-pointer shrink-0"
              aria-label="Back to home"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-slate-900 text-xl sm:text-2xl truncate leading-tight">
                Select Stage ({filteredLevels.length})
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 text-sm font-bold text-slate-700">
              <Check className="w-4 h-4 text-emerald-600" />
              <span className="tabular-nums">{completed}/{TOTAL_LEVELS}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-xl px-2.5 py-1">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="font-display font-bold text-slate-800 text-sm tabular-nums">{totalStars}</span>
            </div>
            <button
              type="button"
              onClick={onOpenShop}
              className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-xl px-2.5 py-1 hover:border-amber-400 cursor-pointer"
              title="Open Coin Shop"
            >
              <Coins className="w-4 h-4 text-amber-500" />
              <span className="font-display font-bold text-slate-800 text-sm tabular-nums">{progress.coins}</span>
              <ShoppingBag className="w-3.5 h-3.5 text-amber-600 hidden sm:block" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-col gap-4">
        {/* Daily Challenge Banner */}
        <button
          type="button"
          onClick={() => onSelectLevel(dailyLevel)}
          className="w-full rounded-3xl p-4 sm:p-5 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 text-white shadow-lg flex items-center justify-between gap-4 cursor-pointer transition-transform hover:-translate-y-0.5 text-left"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/25 backdrop-blur-xs flex items-center justify-center shrink-0">
              <CalendarDays className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-extrabold text-amber-50">
                Daily Challenge · Streak {progress.daily.streak} {progress.daily.streak === 1 ? 'day' : 'days'}
              </p>
              <h2 className="font-display font-bold text-lg sm:text-2xl truncate">
                {dailyLevel.title}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-white/90">
                {dailyLevel.diffCount} hidden differences · Reward +{dailyLevel.rewardCoins} coins
              </p>
            </div>
          </div>
          <span className="shrink-0 bg-white text-orange-600 font-display font-bold px-4 py-2 rounded-2xl text-sm sm:text-base shadow-sm whitespace-nowrap">
            {dailyDone ? 'Replay' : 'Play Now'}
          </span>
        </button>

        {/* Search + Status Row */}
        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cars, birds, homes, dragons, or stage #..."
              className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-slate-100 text-slate-400 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scroll-soft">
            {(
              [
                {id: 'all', label: 'All'},
                {id: 'new', label: 'New Worlds'},
                {id: 'unplayed', label: 'Unplayed'},
                {id: 'completed', label: 'Completed'},
              ] as const
            ).map((sf) => (
              <button
                key={sf.id}
                type="button"
                onClick={() => setStatusFilter(sf.id)}
                className={`px-3 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  statusFilter === sf.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {sf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty & 18 Category Filters */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scroll-soft">
            {(
              [
                {id: 'all', label: `All (${TOTAL_LEVELS})`},
                {id: 'easy', label: `Easy (${diffCounts.easy})`},
                {id: 'medium', label: `Medium (${diffCounts.medium})`},
                {id: 'hard', label: `Hard (${diffCounts.hard})`},
                {id: 'expert', label: `Expert (${diffCounts.expert})`},
              ] as const
            ).map((df) => {
              const active = diffFilter === df.id;
              return (
                <button
                  key={df.id}
                  type="button"
                  onClick={() => setDiffFilter(df.id)}
                  className={`px-4 py-2 rounded-2xl font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {df.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scroll-soft">
            <button
              type="button"
              onClick={() => setCatFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                catFilter === 'all'
                  ? 'bg-slate-800 text-white'
                  : 'bg-white/90 border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              All 18 Themes
            </button>
            {orderedCategories.map((cat) => {
              const meta = CATEGORY_META[cat];
              const active = catFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCatFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white shadow-xs'
                      : 'bg-white/90 border border-slate-200 text-slate-700 hover:text-slate-900'
                  }`}
                  style={active ? {backgroundColor: meta.accent} : undefined}
                >
                  {meta.isNew ? `★ ${meta.label}` : meta.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Levels grid */}
        {filteredLevels.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
            <p className="font-display font-bold text-slate-800 text-lg">No stages match your filters.</p>
            <button
              type="button"
              onClick={() => {
                setDiffFilter('all');
                setCatFilter('all');
                setStatusFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 btn-tactile btn-blue text-white font-display font-semibold px-5 py-2.5 rounded-2xl cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 pb-8">
            {filteredLevels.map((lvl) => {
              const unlocked = isLevelUnlocked(progress, lvl.id, lvl.isStarterOpen);
              const rec = progress.levels[lvl.id];
              const dMeta = DIFFICULTY_META[lvl.difficulty];
              const cMeta = CATEGORY_META[lvl.category];

              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => handleCardClick(lvl, unlocked)}
                  className={`group relative rounded-3xl bg-white p-2.5 border-2 text-left transition-all duration-150 cursor-pointer flex flex-col ${
                    unlocked
                      ? rec?.completed
                        ? 'border-emerald-300 shadow-sm hover:-translate-y-1 hover:shadow-md'
                        : 'border-slate-200 shadow-sm hover:-translate-y-1 hover:border-blue-400 hover:shadow-md'
                      : 'border-slate-200 opacity-85 hover:opacity-100 hover:border-amber-300'
                  }`}
                >
                  {/* Thumbnail preview */}
                  <div className="relative aspect-[10/7] rounded-2xl overflow-hidden border border-slate-100 bg-sky-50">
                    <div className={`w-full h-full ${unlocked ? '' : 'grayscale-[0.45] brightness-90'}`}>
                      <PuzzleScene level={lvl} variant="A" />
                    </div>

                    <span className="absolute top-1.5 left-1.5 bg-slate-900/75 text-white font-display font-bold text-xs px-2 py-0.5 rounded-lg tabular-nums">
                      #{lvl.id}
                    </span>

                    {rec?.completed && (
                      <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                    {!unlocked && (
                      <div className="absolute inset-0 bg-slate-900/35 flex flex-col items-center justify-center text-white">
                        <div className="w-10 h-10 rounded-full bg-slate-900/70 flex items-center justify-center mb-1">
                          <Lock className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-extrabold bg-amber-500 text-white px-2 py-0.5 rounded-lg flex items-center gap-1">
                          <Coins className="w-3 h-3" /> {UNLOCK_LEVEL_COST_COINS}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card details */}
                  <div className="mt-2 px-1 flex-1 flex flex-col justify-between gap-1.5">
                    <div>
                      <p className="font-display font-bold text-slate-900 text-sm leading-snug truncate">
                        {lvl.title}
                      </p>
                      <p className="text-[11px] font-bold text-slate-500 truncate">
                        {cMeta.shortLabel} · {dMeta.label} · {lvl.diffCount} spots
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5" aria-label={`${rec?.stars ?? 0} out of 3 stars`}>
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              (rec?.stars ?? 0) >= s
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-slate-200 fill-slate-100'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-extrabold text-amber-600 tabular-nums">
                        +{lvl.rewardCoins}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>

      {/* Coin unlock modal */}
      {unlockTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border-2 border-slate-100 text-center animate-pop-in">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-3">
              <Unlock className="w-7 h-7" />
            </div>
            <h3 className="font-display font-bold text-slate-900 text-2xl">
              Unlock Stage {unlockTarget.id}?
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 font-semibold">
              {unlockTarget.title} · {DIFFICULTY_META[unlockTarget.difficulty].label}
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Complete the previous stage to open it free, or unlock right now for{' '}
              <strong className="text-amber-600">{UNLOCK_LEVEL_COST_COINS} coins</strong>.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                disabled={progress.coins < UNLOCK_LEVEL_COST_COINS}
                onClick={() => {
                  const lvl = unlockTarget;
                  setUnlockTarget(null);
                  onUnlockWithCoins(lvl.id);
                  onSelectLevel(lvl);
                }}
                className="btn-tactile btn-amber w-full py-3 rounded-2xl text-white font-display font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <Coins className="w-4 h-4" />
                <span>
                  {progress.coins >= UNLOCK_LEVEL_COST_COINS
                    ? `Unlock for ${UNLOCK_LEVEL_COST_COINS} Coins`
                    : `Need ${UNLOCK_LEVEL_COST_COINS} Coins`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setUnlockTarget(null)}
                className="btn-tactile btn-surface w-full py-2.5 rounded-2xl text-slate-700 font-display font-semibold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
