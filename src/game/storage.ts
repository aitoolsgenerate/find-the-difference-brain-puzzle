import {getTodayKey, TOTAL_LEVELS} from './levels';
import {AchievementDef, PlayerProgress} from './types';

const STORAGE_KEY = 'spot_it_brain_puzzle_progress_v1';

export const DAILY_REWARDS: {day: number; coins: number; hints: number; label: string}[] = [
  {day: 1, coins: 30, hints: 0, label: '30 Coins'},
  {day: 2, coins: 45, hints: 1, label: '45 + 1 Hint'},
  {day: 3, coins: 65, hints: 0, label: '65 Coins'},
  {day: 4, coins: 85, hints: 1, label: '85 + 1 Hint'},
  {day: 5, coins: 110, hints: 1, label: '110 + 1 Hint'},
  {day: 6, coins: 140, hints: 2, label: '140 + 2 Hints'},
  {day: 7, coins: 220, hints: 3, label: '220 + 3 Hints'},
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first-win',
    title: 'First Discovery',
    description: 'Complete your very first puzzle level.',
    target: 1,
    rewardCoins: 40,
    iconKey: 'eye',
    color: '#16A34A',
  },
  {
    id: 'spot-25',
    title: 'Sharp Observer',
    description: 'Find 25 hidden differences across any levels.',
    target: 25,
    rewardCoins: 60,
    iconKey: 'target',
    color: '#2563EB',
  },
  {
    id: 'spot-100',
    title: 'Eagle Eye',
    description: 'Find 100 hidden differences in total.',
    target: 100,
    rewardCoins: 120,
    iconKey: 'sparkles',
    color: '#7C3AED',
  },
  {
    id: 'levels-5',
    title: 'Rising Detective',
    description: 'Complete 5 different levels.',
    target: 5,
    rewardCoins: 75,
    iconKey: 'compass',
    color: '#0891B2',
  },
  {
    id: 'levels-15',
    title: 'Puzzle Explorer',
    description: 'Complete 15 different levels.',
    target: 15,
    rewardCoins: 140,
    iconKey: 'medal',
    color: '#EA580C',
  },
  {
    id: 'levels-50',
    title: 'Master Spotter',
    description: 'Complete 50 different levels.',
    target: 50,
    rewardCoins: 300,
    iconKey: 'trophy',
    color: '#D97706',
  },
  {
    id: 'levels-100',
    title: 'Grand Champion',
    description: 'Complete 100 levels in the collection.',
    target: 100,
    rewardCoins: 600,
    iconKey: 'crown',
    color: '#BE123C',
  },
  {
    id: 'perfect-3',
    title: 'Zero Mistakes',
    description: 'Win 3 levels without losing a single life.',
    target: 3,
    rewardCoins: 90,
    iconKey: 'heart',
    color: '#E11D48',
  },
  {
    id: 'hintless-5',
    title: 'Pure Focus',
    description: 'Win 5 levels without using any hints.',
    target: 5,
    rewardCoins: 110,
    iconKey: 'star',
    color: '#CA8A04',
  },
  {
    id: 'fast-3',
    title: 'Lightning Spot',
    description: 'Finish 3 levels in under 35 seconds each.',
    target: 3,
    rewardCoins: 100,
    iconKey: 'zap',
    color: '#0284C7',
  },
  {
    id: 'daily-3',
    title: 'Daily Devotee',
    description: 'Complete 3 Daily Challenge puzzles.',
    target: 3,
    rewardCoins: 150,
    iconKey: 'calendar',
    color: '#059669',
  },
  {
    id: 'coins-500',
    title: 'Treasure Keeper',
    description: 'Hold 500 coins in your wallet.',
    target: 500,
    rewardCoins: 100,
    iconKey: 'coins',
    color: '#F59E0B',
  },
  {
    id: 'levels-150',
    title: 'Stage Legend',
    description: 'Complete 150 puzzle stages.',
    target: 150,
    rewardCoins: 800,
    iconKey: 'trophy',
    color: '#7C3AED',
  },
  {
    id: 'levels-200',
    title: 'Brain Grandmaster',
    description: 'Complete 200 stages across all worlds.',
    target: 200,
    rewardCoins: 1200,
    iconKey: 'crown',
    color: '#0D9488',
  },
];

export const HINT_COST_COINS = 40;
export const CONTINUE_COST_COINS = 50;
export const UNLOCK_LEVEL_COST_COINS = 80;
export const HINT_PACK_3_COST = 95;
export const HINT_PACK_8_COST = 220;
export const UNLOCK_ALL_COST = 350;

export function createInitialProgress(): PlayerProgress {
  return {
    coins: 150,
    hints: 5,
    highestUnlocked: 3, // Levels 1-3 open immediately for instant variety
    unlockedExtras: [],
    levels: {},
    claimedAchievements: [],
    totalDifferencesFound: 0,
    hintlessWins: 0,
    perfectWins: 0,
    fastWins: 0,
    settings: {
      sfxEnabled: true,
      musicEnabled: true,
      musicVolume: 0.28,
      timerEnabled: false,
      relaxedMode: false,
      vibrationEnabled: true,
      showLabelsOnFind: true,
      ringStyle: 'emerald',
      unlockAllStages: false,
    },
    daily: {
      lastClaimDate: null,
      rewardDay: 1,
      lastCompletedDate: null,
      streak: 0,
      completedDates: [],
    },
  };
}

export function loadProgress(): PlayerProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const base = createInitialProgress();
    return {
      ...base,
      ...parsed,
      settings: {
        ...base.settings,
        ...(parsed.settings ?? {}),
      },
      daily: {
        ...base.daily,
        ...(parsed.daily ?? {}),
      },
      levels: parsed.levels ?? {},
      unlockedExtras: Array.isArray(parsed.unlockedExtras) ? parsed.unlockedExtras : [],
      claimedAchievements: Array.isArray(parsed.claimedAchievements)
        ? parsed.claimedAchievements
        : [],
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: PlayerProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function getCompletedCount(progress: PlayerProgress): number {
  return Object.values(progress.levels).filter((l) => l.completed).length;
}

export function getTotalStars(progress: PlayerProgress): number {
  return Object.values(progress.levels).reduce((acc, l) => acc + (l.stars || 0), 0);
}

export function isLevelUnlocked(
  progress: PlayerProgress,
  levelId: number,
  isStarterOpen = false,
): boolean {
  return (
    progress.settings.unlockAllStages ||
    isStarterOpen ||
    levelId <= progress.highestUnlocked ||
    progress.unlockedExtras.includes(levelId)
  );
}

export function canClaimDailyReward(progress: PlayerProgress, today = getTodayKey()): boolean {
  return progress.daily.lastClaimDate !== today;
}

export function isDailyChallengeDone(progress: PlayerProgress, today = getTodayKey()): boolean {
  return progress.daily.completedDates.includes(today);
}

export function getAchievementCurrentValue(id: string, progress: PlayerProgress): number {
  const completed = getCompletedCount(progress);
  switch (id) {
    case 'first-win':
    case 'levels-5':
    case 'levels-15':
    case 'levels-50':
    case 'levels-100':
      return completed;
    case 'spot-25':
    case 'spot-100':
      return progress.totalDifferencesFound;
    case 'perfect-3':
      return progress.perfectWins;
    case 'hintless-5':
      return progress.hintlessWins;
    case 'fast-3':
      return progress.fastWins;
    case 'daily-3':
      return progress.daily.completedDates.length;
    case 'coins-500':
      return progress.coins;
    default:
      return 0;
  }
}

export function getNextPlayableLevelId(progress: PlayerProgress): number {
  for (let id = 1; id <= TOTAL_LEVELS; id++) {
    if (isLevelUnlocked(progress, id) && !progress.levels[id]?.completed) {
      return id;
    }
  }
  return Math.min(progress.highestUnlocked, TOTAL_LEVELS);
}
