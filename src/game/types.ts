export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export type PictureCategory =
  | 'living-rooms'
  | 'bedrooms'
  | 'kitchens'
  | 'gardens'
  | 'animals'
  | 'cartoons'
  | 'kids-toys'
  | 'food-fruits'
  | 'nature'
  | 'cities'
  | 'beaches'
  | 'vehicles'
  | 'shopping-stores'
  | 'funny-pictures'
  | 'cars'
  | 'birds'
  | 'homes'
  | 'dragons';

export type DiffType = 'missing' | 'color' | 'flip' | 'variant' | 'scale' | 'extra';

export type Screen = 'home' | 'levels' | 'game';

export type RingStyle = 'emerald' | 'cyan' | 'amber';

export interface CategoryMeta {
  id: PictureCategory;
  label: string;
  accent: string;
  bgTint: string;
  shortLabel: string;
  isNew?: boolean;
}

export interface LevelConfig {
  id: number;
  title: string;
  category: PictureCategory;
  difficulty: Difficulty;
  seed: number;
  diffCount: number;
  timeLimitSec: number;
  paletteIndex: number;
  rewardCoins: number;
  isDaily?: boolean;
  dailyDate?: string;
  isStarterOpen?: boolean;
}

export interface DifferenceSpot {
  id: string;
  label: string;
  cx: number;
  cy: number;
  hitRadius: number;
  ringRadius: number;
  type: DiffType;
}

export interface LevelProgress {
  completed: boolean;
  stars: number; // 0..3
  bestTimeSec: number | null;
  bestLivesLeft: number;
}

export interface GameSettings {
  sfxEnabled: boolean;
  musicEnabled: boolean;
  musicVolume: number; // 0..1
  timerEnabled: boolean;
  relaxedMode: boolean; // unlimited lives
  vibrationEnabled: boolean;
  showLabelsOnFind: boolean;
  ringStyle: RingStyle;
  unlockAllStages: boolean;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  target: number;
  rewardCoins: number;
  iconKey:
    | 'eye'
    | 'zap'
    | 'star'
    | 'crown'
    | 'calendar'
    | 'coins'
    | 'sparkles'
    | 'trophy'
    | 'compass'
    | 'heart'
    | 'target'
    | 'medal';
  color: string;
}

export interface DailyState {
  lastClaimDate: string | null;
  rewardDay: number; // 1..7
  lastCompletedDate: string | null;
  streak: number;
  completedDates: string[];
}

export interface PlayerProgress {
  coins: number;
  hints: number;
  highestUnlocked: number;
  unlockedExtras: number[];
  levels: Record<number, LevelProgress>;
  claimedAchievements: string[];
  totalDifferencesFound: number;
  hintlessWins: number;
  perfectWins: number;
  fastWins: number;
  settings: GameSettings;
  daily: DailyState;
}
