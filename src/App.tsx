import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {AchievementsModal} from './components/AchievementsModal';
import {DailyRewardsModal} from './components/DailyRewardsModal';
import {GameView, WinResult} from './components/GameView';
import {HomeView} from './components/HomeView';
import {LevelSelectView} from './components/LevelSelectView';
import {OfflineIndicator} from './components/PWAControls';
import {SettingsModal} from './components/SettingsModal';
import {ShopModal} from './components/ShopModal';
import {VictoryModal} from './components/VictoryModal';
import {gameAudio} from './game/audio';
import {
  getDailyChallengeLevel,
  getLevelById,
  getTodayKey,
  TOTAL_LEVELS,
} from './game/levels';
import {
  ACHIEVEMENTS,
  CONTINUE_COST_COINS,
  createInitialProgress,
  DAILY_REWARDS,
  getAchievementCurrentValue,
  getNextPlayableLevelId,
  HINT_COST_COINS,
  loadProgress,
  saveProgress,
  UNLOCK_LEVEL_COST_COINS,
} from './game/storage';
import {GameSettings, LevelConfig, PictureCategory, PlayerProgress, Screen} from './game/types';

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getTodayKey(d);
}

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [screen, setScreen] = useState<Screen>('home');
  const [activeLevel, setActiveLevel] = useState<LevelConfig | null>(null);
  const [gameInstanceKey, setGameInstanceKey] = useState(0);
  const [winResult, setWinResult] = useState<WinResult | null>(null);

  const [showSettings, setShowSettings] = useState(false);
  const [showRewards, setShowRewards] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const [levelInitialCategory, setLevelInitialCategory] = useState<PictureCategory | 'all'>('all');

  const todayKey = useMemo(() => getTodayKey(), []);
  const dailyLevel = useMemo(() => getDailyChallengeLevel(todayKey), [todayKey]);

  // Persist progress automatically whenever it updates
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Sync Web Audio configuration
  useEffect(() => {
    gameAudio.configure(
      progress.settings.sfxEnabled,
      progress.settings.musicEnabled,
      progress.settings.musicVolume,
    );
  }, [progress.settings]);

  // Unlock browser AudioContext on first interaction
  useEffect(() => {
    const unlock = () => gameAudio.unlock();
    window.addEventListener('pointerdown', unlock, {once: true});
    window.addEventListener('keydown', unlock, {once: true});
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const unclaimedAchievements = useMemo(() => {
    return ACHIEVEMENTS.filter((ach) => {
      const val = getAchievementCurrentValue(ach.id, progress);
      return val >= ach.target && !progress.claimedAchievements.includes(ach.id);
    }).length;
  }, [progress]);

  const startLevel = useCallback((lvl: LevelConfig) => {
    gameAudio.playClick();
    setWinResult(null);
    setActiveLevel(lvl);
    setGameInstanceKey((k) => k + 1);
    setScreen('game');
  }, []);

  const handlePlayNext = useCallback(() => {
    const nextId = getNextPlayableLevelId(progress);
    const lvl = getLevelById(nextId);
    if (lvl) startLevel(lvl);
  }, [progress, startLevel]);

  const handleUpdateSettings = useCallback((patch: Partial<GameSettings>) => {
    gameAudio.playClick();
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  }, []);

  const handleToggleSound = useCallback(() => {
    setProgress((prev) => {
      const currentlyOn = prev.settings.sfxEnabled || prev.settings.musicEnabled;
      const next = !currentlyOn;
      if (next) gameAudio.unlock();
      return {
        ...prev,
        settings: {
          ...prev.settings,
          sfxEnabled: next,
          musicEnabled: next,
        },
      };
    });
  }, []);

  const handleToggleTimer = useCallback(() => {
    gameAudio.playClick();
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        timerEnabled: !prev.settings.timerEnabled,
      },
    }));
  }, []);

  const handleUseHint = useCallback((): boolean => {
    if (progress.hints > 0) {
      setProgress((prev) => ({...prev, hints: Math.max(0, prev.hints - 1)}));
      return true;
    }
    if (progress.coins >= HINT_COST_COINS) {
      setProgress((prev) => ({...prev, coins: Math.max(0, prev.coins - HINT_COST_COINS)}));
      return true;
    }
    return false;
  }, [progress.coins, progress.hints]);

  const handleSpendContinueCoins = useCallback((): boolean => {
    if (progress.coins >= CONTINUE_COST_COINS) {
      setProgress((prev) => ({...prev, coins: Math.max(0, prev.coins - CONTINUE_COST_COINS)}));
      return true;
    }
    return false;
  }, [progress.coins]);

  const handleUnlockWithCoins = useCallback((levelId: number) => {
    setProgress((prev) => {
      if (prev.coins < UNLOCK_LEVEL_COST_COINS) return prev;
      if (prev.unlockedExtras.includes(levelId)) return prev;
      gameAudio.playCoin();
      return {
        ...prev,
        coins: prev.coins - UNLOCK_LEVEL_COST_COINS,
        unlockedExtras: [...prev.unlockedExtras, levelId],
      };
    });
  }, []);

  const handleWin = useCallback(
    (result: WinResult) => {
      setWinResult(result);
      setProgress((prev) => {
        const next: PlayerProgress = {
          ...prev,
          coins: prev.coins + result.coinsEarned,
          totalDifferencesFound: prev.totalDifferencesFound + result.level.diffCount,
          hintlessWins: prev.hintlessWins + (result.hintsUsed === 0 ? 1 : 0),
          perfectWins: prev.perfectWins + (result.livesLeft === 3 ? 1 : 0),
          fastWins: prev.fastWins + (result.elapsedSec <= 35 ? 1 : 0),
          levels: {...prev.levels},
          daily: {...prev.daily, completedDates: [...prev.daily.completedDates]},
        };

        if (result.level.isDaily && result.level.dailyDate) {
          const dKey = result.level.dailyDate;
          if (!next.daily.completedDates.includes(dKey)) {
            next.daily.completedDates.push(dKey);
            const yesterday = getYesterdayKey();
            next.daily.streak =
              prev.daily.lastCompletedDate === yesterday ? prev.daily.streak + 1 : 1;
            next.daily.lastCompletedDate = dKey;
          }
        } else {
          const existing = prev.levels[result.level.id];
          next.levels[result.level.id] = {
            completed: true,
            stars: Math.max(existing?.stars ?? 0, result.stars),
            bestTimeSec:
              existing?.bestTimeSec != null
                ? Math.min(existing.bestTimeSec, result.elapsedSec)
                : result.elapsedSec,
            bestLivesLeft: Math.max(existing?.bestLivesLeft ?? 0, result.livesLeft),
          };
          next.highestUnlocked = Math.min(
            TOTAL_LEVELS,
            Math.max(prev.highestUnlocked, result.level.id + 1),
          );
        }

        return next;
      });
    },
    [],
  );

  const handleClaimDailyReward = useCallback(() => {
    setProgress((prev) => {
      if (prev.daily.lastClaimDate === todayKey) return prev;
      const day = prev.daily.rewardDay;
      const reward = DAILY_REWARDS.find((r) => r.day === day) ?? DAILY_REWARDS[0];
      const nextDay = day >= 7 ? 1 : day + 1;
      gameAudio.playCoin();
      return {
        ...prev,
        coins: prev.coins + reward.coins,
        hints: prev.hints + reward.hints,
        daily: {
          ...prev.daily,
          lastClaimDate: todayKey,
          rewardDay: nextDay,
        },
      };
    });
  }, [todayKey]);

  const handleClaimAchievement = useCallback((id: string, rewardCoins: number) => {
    setProgress((prev) => {
      if (prev.claimedAchievements.includes(id)) return prev;
      gameAudio.playCoin();
      return {
        ...prev,
        coins: prev.coins + rewardCoins,
        claimedAchievements: [...prev.claimedAchievements, id],
      };
    });
  }, []);

  const handleBuyHints = useCallback((count: number, cost: number) => {
    setProgress((prev) => {
      if (prev.coins < cost) return prev;
      gameAudio.playCoin();
      return {
        ...prev,
        coins: prev.coins - cost,
        hints: prev.hints + count,
      };
    });
  }, []);

  const handleBuyUnlockAll = useCallback((cost: number) => {
    setProgress((prev) => {
      if (prev.coins < cost || prev.settings.unlockAllStages) return prev;
      gameAudio.playVictory();
      return {
        ...prev,
        coins: prev.coins - cost,
        settings: {
          ...prev.settings,
          unlockAllStages: true,
        },
      };
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    gameAudio.playClick();
    const fresh = createInitialProgress();
    setProgress(fresh);
    setWinResult(null);
    setActiveLevel(null);
    setScreen('home');
    setShowSettings(false);
  }, []);

  return (
    <div className="min-h-screen w-full">
      {screen === 'home' && (
        <HomeView
          progress={progress}
          dailyLevel={dailyLevel}
          unclaimedAchievements={unclaimedAchievements}
          onPlayNext={handlePlayNext}
          onOpenLevels={(category) => {
            gameAudio.playClick();
            setLevelInitialCategory(category ?? 'all');
            setScreen('levels');
          }}
          onOpenDaily={() => startLevel(dailyLevel)}
          onOpenRewards={() => {
            gameAudio.playClick();
            setShowRewards(true);
          }}
          onOpenAchievements={() => {
            gameAudio.playClick();
            setShowAchievements(true);
          }}
          onOpenShop={() => {
            gameAudio.playClick();
            setShowShop(true);
          }}
          onOpenSettings={() => {
            gameAudio.playClick();
            setShowSettings(true);
          }}
          onToggleSound={handleToggleSound}
        />
      )}

      {screen === 'levels' && (
        <LevelSelectView
          key={levelInitialCategory}
          progress={progress}
          dailyLevel={dailyLevel}
          initialCategory={levelInitialCategory}
          onBack={() => {
            gameAudio.playClick();
            setScreen('home');
          }}
          onSelectLevel={startLevel}
          onUnlockWithCoins={handleUnlockWithCoins}
          onOpenShop={() => {
            gameAudio.playClick();
            setShowShop(true);
          }}
        />
      )}

      {screen === 'game' && activeLevel && (
        <GameView
          key={`${activeLevel.id}-${gameInstanceKey}`}
          level={activeLevel}
          progress={progress}
          onExitHome={() => {
            gameAudio.playClick();
            setWinResult(null);
            setScreen('home');
          }}
          onExitLevels={() => {
            gameAudio.playClick();
            setWinResult(null);
            setScreen('levels');
          }}
          onUseHint={handleUseHint}
          onSpendContinueCoins={handleSpendContinueCoins}
          onToggleSound={handleToggleSound}
          onToggleTimer={handleToggleTimer}
          onWin={handleWin}
        />
      )}

      {winResult && (
        <VictoryModal
          result={winResult}
          newAchievementCount={unclaimedAchievements}
          onNextLevel={() => {
            const nextLvl = getLevelById(winResult.level.id + 1);
            if (nextLvl) {
              startLevel(nextLvl);
            } else {
              setWinResult(null);
              setScreen('levels');
            }
          }}
          onReplay={() => startLevel(winResult.level)}
          onHome={() => {
            gameAudio.playClick();
            setWinResult(null);
            setScreen('home');
          }}
          onOpenAchievements={() => {
            gameAudio.playClick();
            setShowAchievements(true);
          }}
        />
      )}

      {showRewards && (
        <DailyRewardsModal
          progress={progress}
          onClaim={handleClaimDailyReward}
          onClose={() => {
            gameAudio.playClick();
            setShowRewards(false);
          }}
        />
      )}

      {showAchievements && (
        <AchievementsModal
          progress={progress}
          onClaim={handleClaimAchievement}
          onClose={() => {
            gameAudio.playClick();
            setShowAchievements(false);
          }}
        />
      )}

      {showShop && (
        <ShopModal
          progress={progress}
          onBuyHints={handleBuyHints}
          onUnlockAll={handleBuyUnlockAll}
          onClose={() => {
            gameAudio.playClick();
            setShowShop(false);
          }}
        />
      )}

      {showSettings && (
        <SettingsModal
          settings={progress.settings}
          onUpdate={handleUpdateSettings}
          onResetProgress={handleResetProgress}
          onClose={() => {
            gameAudio.playClick();
            setShowSettings(false);
          }}
        />
      )}

      <OfflineIndicator />
    </div>
  );
}
