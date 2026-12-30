import React, {useMemo} from 'react';
import {
  Award,
  CalendarDays,
  Car,
  CheckCircle2,
  Coins,
  Feather,
  Flame,
  Gift,
  Grid2x2,
  Home,
  Play,
  Settings,
  ShoppingBag,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ALL_CATEGORIES,
  ALL_LEVELS,
  CATEGORY_META,
  FEATURED_NEW_CATEGORIES,
  TOTAL_LEVELS,
} from '../game/levels';
import {buildLevelScene, PuzzleScene} from '../game/sceneBuilder';
import {
  canClaimDailyReward,
  getCompletedCount,
  getNextPlayableLevelId,
  getTotalStars,
  isDailyChallengeDone,
} from '../game/storage';
import {LevelConfig, PictureCategory, PlayerProgress} from '../game/types';
import {LogoEmblem} from './LogoEmblem';
import {PWAInstallButton} from './PWAControls';

interface HomeViewProps {
  progress: PlayerProgress;
  dailyLevel: LevelConfig;
  unclaimedAchievements: number;
  onPlayNext: () => void;
  onOpenLevels: (category?: PictureCategory) => void;
  onOpenDaily: () => void;
  onOpenRewards: () => void;
  onOpenAchievements: () => void;
  onOpenShop: () => void;
  onOpenSettings: () => void;
  onToggleSound: () => void;
}

const WORLD_ICONS: Record<string, React.ReactNode> = {
  cars: <Car className="w-5 h-5" />,
  birds: <Feather className="w-5 h-5" />,
  homes: <Home className="w-5 h-5" />,
  dragons: <Flame className="w-5 h-5" />,
};

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  dailyLevel,
  unclaimedAchievements,
  onPlayNext,
  onOpenLevels,
  onOpenDaily,
  onOpenRewards,
  onOpenAchievements,
  onOpenShop,
  onOpenSettings,
  onToggleSound,
}) => {
  const completedCount = getCompletedCount(progress);
  const totalStars = getTotalStars(progress);
  const maxStars = TOTAL_LEVELS * 3;
  const nextId = getNextPlayableLevelId(progress);
  const rewardReady = canClaimDailyReward(progress);
  const dailyDone = isDailyChallengeDone(progress);
  const soundOn = progress.settings.sfxEnabled || progress.settings.musicEnabled;

  // Live colorful teaser split preview showing the real illustration engine
  const teaserLevel = ALL_LEVELS[(nextId - 1) % ALL_LEVELS.length] ?? ALL_LEVELS[0];
  const teaserScene = useMemo(() => buildLevelScene(teaserLevel), [teaserLevel]);
  const pct = Math.round((completedCount / TOTAL_LEVELS) * 100);

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col">
      {/* Subtle floating decorative shapes */}
      <div
        className="pointer-events-none fixed -top-24 -left-24 w-72 h-72 rounded-full bg-sky-200/40 blur-3xl animate-float-slow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed top-1/3 -right-24 w-80 h-80 rounded-full bg-amber-200/35 blur-3xl animate-float-reverse"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -bottom-24 left-1/4 w-80 h-80 rounded-full bg-emerald-200/30 blur-3xl animate-float-slow"
        aria-hidden="true"
      />

      {/* Top stats bar */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <button
            type="button"
            onClick={onOpenShop}
            className="flex items-center gap-1.5 bg-white/95 border border-amber-200 rounded-2xl px-3 py-1.5 shadow-sm hover:border-amber-400 transition-colors cursor-pointer"
            title="Open Coin Shop"
          >
            <Coins className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0" />
            <span className="font-display font-bold text-slate-800 text-sm sm:text-base tabular-nums">
              {progress.coins}
            </span>
          </button>
          <div className="flex items-center gap-1.5 bg-white/95 border border-sky-200 rounded-2xl px-3 py-1.5 shadow-sm">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-amber-400 shrink-0" />
            <span className="font-display font-bold text-slate-800 text-sm sm:text-base tabular-nums">
              {totalStars}/{maxStars}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 bg-white/95 border border-emerald-200 rounded-2xl px-3 py-1.5 shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-display font-bold text-slate-800 text-sm tabular-nums">
              {completedCount}/{TOTAL_LEVELS}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundOn ? 'Mute sound' : 'Unmute sound'}
            className="btn-tactile btn-surface w-11 h-11 rounded-2xl flex items-center justify-center text-slate-700 cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-5 h-5 text-blue-600" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Settings"
            className="btn-tactile btn-surface w-11 h-11 rounded-2xl flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <Settings className="w-5 h-5 text-slate-700" />
          </button>
        </div>
      </header>

      {/* Main content split */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 flex flex-col justify-center gap-7">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column: Game Logo + Action Controls */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="flex items-center gap-4 mb-4">
              <LogoEmblem size={76} className="drop-shadow-lg shrink-0" />
              <div className="text-left">
                <p className="text-sm font-extrabold text-blue-600 tracking-wide">Brain Puzzle</p>
                <h1
                  className="font-display font-bold text-slate-900 leading-[1.05] text-4xl sm:text-5xl"
                  style={{textWrap: 'balance'}}
                >
                  Find the Difference
                </h1>
              </div>
            </div>

            <p className="text-slate-600 text-base sm:text-lg max-w-md mb-6 font-medium leading-relaxed">
              Spot hidden details across{' '}
              <span className="font-extrabold text-slate-800">{TOTAL_LEVELS} stages</span> and{' '}
              <span className="font-extrabold text-slate-800">{ALL_CATEGORIES.length} themes</span>{' '}
              including Cars, Birds, Homes, and Dragons.
            </p>

            {/* Primary CTA */}
            <div className="w-full max-w-sm flex flex-col gap-3">
              <button
                type="button"
                onClick={onPlayNext}
                className="btn-tactile btn-emerald w-full py-4 px-6 rounded-3xl text-white font-display font-bold text-xl flex items-center justify-center gap-3 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-6 h-6 fill-white shrink-0" />
                <span>Play Level {nextId}</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onOpenLevels()}
                  className="btn-tactile btn-blue py-3.5 px-4 rounded-2xl text-white font-display font-bold text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Grid2x2 className="w-5 h-5 shrink-0" />
                  <span>All {TOTAL_LEVELS} Stages</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenDaily}
                  className="btn-tactile btn-amber py-3.5 px-4 rounded-2xl text-white font-display font-bold text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap relative"
                >
                  <CalendarDays className="w-5 h-5 shrink-0" />
                  <span>{dailyDone ? 'Daily Done' : 'Daily Puzzle'}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={onOpenRewards}
                  className="btn-tactile btn-surface py-2.5 px-2.5 rounded-2xl text-slate-800 font-display font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Gift className={`w-4 h-4 shrink-0 ${rewardReady ? 'text-rose-500' : 'text-amber-500'}`} />
                  <span>{rewardReady ? 'Bonus!' : 'Bonus'}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenAchievements}
                  className="btn-tactile btn-surface py-2.5 px-2.5 rounded-2xl text-slate-800 font-display font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Award className="w-4 h-4 text-violet-600 shrink-0" />
                  <span>Badges{unclaimedAchievements > 0 ? ` (${unclaimedAchievements})` : ''}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenShop}
                  className="btn-tactile btn-surface py-2.5 px-2.5 rounded-2xl text-slate-800 font-display font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Shop</span>
                </button>
              </div>

              <div className="pt-1 flex justify-center lg:justify-start">
                <PWAInstallButton className="w-full sm:w-auto" />
              </div>
            </div>
          </div>

          {/* Right column: Interactive live split-scene teaser card */}
          <div className="lg:col-span-6 w-full flex flex-col items-center">
            <button
              type="button"
              onClick={onPlayNext}
              className="group w-full max-w-xl bg-white rounded-[2rem] p-3.5 sm:p-4 shadow-xl border-2 border-slate-100 transition-transform duration-200 hover:-translate-y-1 cursor-pointer text-left"
              aria-label={`Start Level ${teaserLevel.id}: ${teaserLevel.title}`}
            >
              <div className="grid grid-cols-2 gap-2 sm:gap-3 rounded-2xl overflow-hidden">
                <div className="relative aspect-[10/7] rounded-2xl overflow-hidden border-2 border-slate-200 bg-sky-50">
                  <PuzzleScene level={teaserLevel} variant="A" sceneData={teaserScene} />
                  <span className="absolute top-2 left-2 bg-slate-900/75 text-white font-display font-semibold text-xs px-2 py-0.5 rounded-lg">
                    A
                  </span>
                </div>
                <div className="relative aspect-[10/7] rounded-2xl overflow-hidden border-2 border-slate-200 bg-sky-50">
                  <PuzzleScene level={teaserLevel} variant="B" sceneData={teaserScene} />
                  <span className="absolute top-2 left-2 bg-blue-600/90 text-white font-display font-semibold text-xs px-2 py-0.5 rounded-lg">
                    B
                  </span>
                  {teaserScene.differences[0] && (
                    <span
                      className="pointer-events-none absolute border-3 border-emerald-500 rounded-full shadow-[0_0_0_3px_rgba(255,255,255,0.85)] opacity-85 group-hover:scale-110 transition-transform"
                      style={{
                        width: `${teaserScene.differences[0].ringRadius * 0.2}%`,
                        aspectRatio: '1 / 1',
                        left: `${(teaserScene.differences[0].cx / 1000) * 100}%`,
                        top: `${(teaserScene.differences[0].cy / 700) * 100}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                    />
                  )}
                </div>
              </div>

              <div className="mt-3.5 px-1 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display font-bold text-slate-900 text-lg truncate">
                    Level {teaserLevel.id}: {teaserLevel.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 font-semibold">
                    {teaserLevel.diffCount} differences · Tap to start
                  </p>
                </div>
                <div className="shrink-0 bg-emerald-50 text-emerald-700 font-display font-bold text-sm px-3 py-1.5 rounded-xl">
                  {pct}% Done
                </div>
              </div>

              <div className="mt-3 h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-blue-500 transition-all duration-500"
                  style={{width: `${Math.max(4, pct)}%`}}
                />
              </div>
            </button>

            <p className="mt-3 text-xs sm:text-sm font-semibold text-slate-500 text-center">
              Today’s Daily Challenge: {dailyLevel.title} · {dailyLevel.diffCount} spots · +{dailyLevel.rewardCoins} coins
            </p>
          </div>
        </div>

        {/* Featured Worlds Quick-Launch Row: Cars, Birds, Homes & Dragons */}
        <section className="w-full">
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="font-display font-bold text-slate-800 text-lg sm:text-xl">
              Explore New Worlds
            </h2>
            <button
              type="button"
              onClick={() => onOpenLevels()}
              className="text-xs sm:text-sm font-extrabold text-blue-600 hover:underline cursor-pointer"
            >
              View all {ALL_CATEGORIES.length} themes
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {FEATURED_NEW_CATEGORIES.map((catId) => {
              const meta = CATEGORY_META[catId];
              const stageCount = ALL_LEVELS.filter((l) => l.category === catId).length;
              return (
                <button
                  key={catId}
                  type="button"
                  onClick={() => onOpenLevels(catId)}
                  className="btn-tactile rounded-2xl bg-white border-2 border-slate-100 hover:border-slate-300 p-3.5 shadow-sm flex items-center gap-3 text-left cursor-pointer"
                >
                  <div
                    className="w-11 h-11 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-xs"
                    style={{backgroundColor: meta.accent}}
                  >
                    {WORLD_ICONS[catId]}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-slate-900 text-sm sm:text-base truncate">
                      {meta.shortLabel}
                    </p>
                    <p className="text-[11px] font-bold text-slate-500">
                      {stageCount} stages
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
