import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  Check,
  Clock,
  Coins,
  Heart,
  Home,
  Infinity as InfinityIcon,
  Lightbulb,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {gameAudio} from '../game/audio';
import {CATEGORY_META, DIFFICULTY_META} from '../game/levels';
import {
  buildLevelScene,
  PuzzleScene,
  SCENE_HEIGHT,
  SCENE_WIDTH,
} from '../game/sceneBuilder';
import {CONTINUE_COST_COINS, HINT_COST_COINS} from '../game/storage';
import {DifferenceSpot, LevelConfig, PlayerProgress} from '../game/types';

interface WrongTapMark {
  id: number;
  x: number;
  y: number;
  side: 'A' | 'B';
}

interface FloatingCallout {
  id: number;
  x: number;
  y: number;
  side: 'A' | 'B';
  text: string;
}

export interface WinResult {
  level: LevelConfig;
  livesLeft: number;
  hintsUsed: number;
  elapsedSec: number;
  stars: number;
  coinsEarned: number;
}

interface GameViewProps {
  level: LevelConfig;
  progress: PlayerProgress;
  onExitHome: () => void;
  onExitLevels: () => void;
  onUseHint: () => boolean;
  onSpendContinueCoins: () => boolean;
  onToggleSound: () => void;
  onToggleTimer: () => void;
  onWin: (result: WinResult) => void;
}

const MAX_LIVES = 3;
const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

const RING_PALETTE = {
  emerald: {stroke: '#16A34A', fill: '#22C55E', badge: '#16A34A'},
  cyan: {stroke: '#0891B2', fill: '#06B6D4', badge: '#0891B2'},
  amber: {stroke: '#D97706', fill: '#F59E0B', badge: '#D97706'},
} as const;

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.ceil(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const GameView: React.FC<GameViewProps> = ({
  level,
  progress,
  onExitHome,
  onExitLevels,
  onUseHint,
  onSpendContinueCoins,
  onToggleSound,
  onToggleTimer,
  onWin,
}) => {
  const sceneData = useMemo(() => buildLevelScene(level), [level]);
  const totalDiffs = sceneData.differences.length;

  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [lives, setLives] = useState<number>(MAX_LIVES);
  const [hintsUsed, setHintsUsed] = useState<number>(0);
  const [hintTargetId, setHintTargetId] = useState<string | null>(null);
  const [wrongMarks, setWrongMarks] = useState<WrongTapMark[]>([]);
  const [callouts, setCallouts] = useState<FloatingCallout[]>([]);
  const [shaking, setShaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [failedReason, setFailedReason] = useState<'lives' | 'time' | null>(null);
  const [combo, setCombo] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timeLeft, setTimeLeft] = useState(level.timeLimitSec);
  const [notice, setNotice] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  // Synchronized zoom & pan state (pan is normalized fraction of viewport width/height)
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({x: 0, y: 0});

  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
    moved: boolean;
    side: 'A' | 'B';
  } | null>(null);

  const pinchRef = useRef<{
    initialDist: number;
    initialZoom: number;
  } | null>(null);
  const activeTouchesRef = useRef<Map<number, {x: number; y: number}>>(new Map());
  const wrongCooldownRef = useRef(0);
  const markIdRef = useRef(1);
  const comboTimerRef = useRef<number | null>(null);
  const lastFoundAtRef = useRef(0);
  const boardARef = useRef<HTMLDivElement | null>(null);
  const boardBRef = useRef<HTMLDivElement | null>(null);

  const timerActive = progress.settings.timerEnabled;
  const relaxedMode = progress.settings.relaxedMode;
  const showLabels = progress.settings.showLabelsOnFind;
  const ringColors = RING_PALETTE[progress.settings.ringStyle] ?? RING_PALETTE.emerald;
  const soundOn = progress.settings.sfxEnabled || progress.settings.musicEnabled;

  const vibrate = useCallback(
    (pattern: number | number[]) => {
      if (!progress.settings.vibrationEnabled) return;
      try {
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          navigator.vibrate(pattern);
        }
      } catch {
        // Ignore unsupported vibration APIs
      }
    },
    [progress.settings.vibrationEnabled],
  );

  // Reset cleanly whenever level changes
  const resetLevel = useCallback(() => {
    setFoundIds([]);
    setLives(MAX_LIVES);
    setHintsUsed(0);
    setHintTargetId(null);
    setWrongMarks([]);
    setCallouts([]);
    setShaking(false);
    setPaused(false);
    setFailedReason(null);
    setCombo(0);
    setElapsedSec(0);
    setTimeLeft(level.timeLimitSec);
    setFinished(false);
    setZoom(1);
    setPan({x: 0, y: 0});
    setNotice(null);
  }, [level.timeLimitSec]);

  useEffect(() => {
    resetLevel();
  }, [level.id, level.seed, resetLevel]);

  const showTempNotice = useCallback((msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((curr) => (curr === msg ? null : curr));
    }, 1800);
  }, []);

  // Clamp pan offsets so images stay neatly inside their frames
  const clampPan = useCallback((px: number, py: number, z: number) => {
    if (z <= 1.001) return {x: 0, y: 0};
    const maxOffset = ((z - 1) / (2 * z)) * 100;
    return {
      x: Math.max(-maxOffset, Math.min(maxOffset, px)),
      y: Math.max(-maxOffset, Math.min(maxOffset, py)),
    };
  }, []);

  const applyZoom = useCallback(
    (nextZoom: number) => {
      const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round(nextZoom * 10) / 10));
      setZoom(clamped);
      setPan((p) => clampPan(p.x, p.y, clamped));
    },
    [clampPan],
  );

  // Elapsed + optional countdown timer
  useEffect(() => {
    if (paused || failedReason || finished) return;
    const id = window.setInterval(() => {
      setElapsedSec((e) => e + 1);
      if (timerActive) {
        setTimeLeft((t) => {
          if (t <= 1) {
            setFailedReason('time');
            gameAudio.playGameOver();
            return 0;
          }
          return t - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, failedReason, finished, timerActive]);

  // Clear hint marker once that difference is found
  useEffect(() => {
    if (hintTargetId && foundIds.includes(hintTargetId)) {
      setHintTargetId(null);
    }
  }, [foundIds, hintTargetId]);

  const handleVictoryCheck = useCallback(
    (newFoundIds: string[], currentLives: number, currentHints: number) => {
      if (newFoundIds.length < totalDiffs || finished) return;
      setFinished(true);
      gameAudio.playVictory();

      // Calculate stars (1..3)
      let stars = 1;
      if (currentLives === MAX_LIVES && currentHints <= 1) stars = 3;
      else if (currentLives >= 2) stars = 2;

      const starBonus = stars * 15;
      const hintlessBonus = currentHints === 0 ? 25 : 0;
      const coinsEarned = level.rewardCoins + starBonus + hintlessBonus;

      window.setTimeout(() => {
        onWin({
          level,
          livesLeft: currentLives,
          hintsUsed: currentHints,
          elapsedSec,
          stars,
          coinsEarned,
        });
      }, 620);
    },
    [elapsedSec, finished, level, onWin, totalDiffs],
  );

  // Evaluate tap/click in canonical SVG coordinate space (1000 x 700)
  const evaluateTap = useCallback(
    (clientX: number, clientY: number, side: 'A' | 'B') => {
      if (paused || failedReason || finished) return;
      const container = side === 'A' ? boardARef.current : boardBRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      // Convert viewport point back through synchronized transform (translate then scale around center)
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const panPxX = (pan.x / 100) * rect.width * zoom;
      const panPxY = (pan.y / 100) * rect.height * zoom;
      const unscaledX = (clientX - cx - panPxX) / zoom + rect.width / 2;
      const unscaledY = (clientY - cy - panPxY) / zoom + rect.height / 2;

      const sceneX = (unscaledX / rect.width) * SCENE_WIDTH;
      const sceneY = (unscaledY / rect.height) * SCENE_HEIGHT;

      if (sceneX < 0 || sceneX > SCENE_WIDTH || sceneY < 0 || sceneY > SCENE_HEIGHT) return;

      // Find closest unfound difference within hitRadius
      let bestSpot: DifferenceSpot | null = null;
      let bestDist = Infinity;
      for (const spot of sceneData.differences) {
        if (foundIds.includes(spot.id)) continue;
        const d = Math.hypot(sceneX - spot.cx, sceneY - spot.cy);
        if (d <= spot.hitRadius && d < bestDist) {
          bestDist = d;
          bestSpot = spot;
        }
      }

      if (bestSpot) {
        const nextFound = [...foundIds, bestSpot.id];
        setFoundIds(nextFound);

        const now = Date.now();
        const nextCombo = now - lastFoundAtRef.current < 4500 ? combo + 1 : 1;
        lastFoundAtRef.current = now;
        setCombo(nextCombo);
        if (comboTimerRef.current) window.clearTimeout(comboTimerRef.current);
        comboTimerRef.current = window.setTimeout(() => setCombo(0), 4600);

        gameAudio.playCorrect(nextCombo);
        vibrate(25);

        if (showLabels) {
          const cid = markIdRef.current++;
          setCallouts((prev) => [
            ...prev,
            {
              id: cid,
              x: bestSpot.cx,
              y: Math.max(70, bestSpot.cy - bestSpot.ringRadius - 8),
              side,
              text: nextCombo >= 2 ? `${nextCombo}x ${bestSpot.label}!` : `${bestSpot.label}!`,
            },
          ]);
          window.setTimeout(() => {
            setCallouts((prev) => prev.filter((c) => c.id !== cid));
          }, 850);
        }

        handleVictoryCheck(nextFound, lives, hintsUsed);
        return;
      }

      // If tapping on an already-found difference, ignore gracefully without punishing
      const alreadyFound = sceneData.differences.some(
        (spot) => foundIds.includes(spot.id) && Math.hypot(sceneX - spot.cx, sceneY - spot.cy) <= spot.ringRadius,
      );
      if (alreadyFound) return;

      // Wrong tap cooldown (prevents rapid double-tap life loss)
      const now = Date.now();
      if (now < wrongCooldownRef.current) return;
      wrongCooldownRef.current = now + 450;

      gameAudio.playWrong();
      vibrate([35, 30, 35]);
      setCombo(0);
      setShaking(true);
      window.setTimeout(() => setShaking(false), 300);

      const wid = markIdRef.current++;
      setWrongMarks((prev) => [...prev, {id: wid, x: sceneX, y: sceneY, side}]);
      window.setTimeout(() => {
        setWrongMarks((prev) => prev.filter((w) => w.id !== wid));
      }, 600);

      if (!relaxedMode) {
        setLives((prev) => {
          const next = Math.max(0, prev - 1);
          if (next === 0) {
            window.setTimeout(() => {
              setFailedReason('lives');
              gameAudio.playGameOver();
            }, 220);
          }
          return next;
        });
      }
    },
    [
      combo,
      failedReason,
      finished,
      foundIds,
      handleVictoryCheck,
      hintsUsed,
      lives,
      pan.x,
      pan.y,
      paused,
      relaxedMode,
      sceneData.differences,
      showLabels,
      vibrate,
      zoom,
    ],
  );

  // Pointer handlers for unified mouse click + touch tap + pan drag
  const handlePointerDown = (side: 'A' | 'B') => (e: React.PointerEvent<HTMLDivElement>) => {
    if (paused || failedReason || finished) return;
    if (e.pointerType === 'touch') {
      activeTouchesRef.current.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if (activeTouchesRef.current.size === 2) {
        const pts = Array.from(activeTouchesRef.current.values());
        pinchRef.current = {
          initialDist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
          initialZoom: zoom,
        };
        dragRef.current = null;
        return;
      }
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
      moved: false,
      side,
    };
  };

  const handlePointerMove = (side: 'A' | 'B') => (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' && activeTouchesRef.current.has(e.pointerId)) {
      activeTouchesRef.current.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if (activeTouchesRef.current.size === 2 && pinchRef.current) {
        const pts = Array.from(activeTouchesRef.current.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const ratio = dist / Math.max(10, pinchRef.current.initialDist);
        applyZoom(pinchRef.current.initialZoom * ratio);
        return;
      }
    }

    const drag = dragRef.current;
    if (!drag || !drag.active || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.hypot(dx, dy) > 8) {
      drag.moved = true;
    }

    if (drag.moved && zoom > 1.01) {
      const container = side === 'A' ? boardARef.current : boardBRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const nextX = drag.origPanX + (dx / (rect.width * zoom)) * 100;
      const nextY = drag.origPanY + (dy / (rect.height * zoom)) * 100;
      setPan(clampPan(nextX, nextY, zoom));
    }
  };

  const handlePointerUp = (side: 'A' | 'B') => (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      activeTouchesRef.current.delete(e.pointerId);
      if (activeTouchesRef.current.size < 2) {
        pinchRef.current = null;
      }
    }
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const wasTap = !drag.moved;
    dragRef.current = null;
    if (wasTap) {
      evaluateTap(e.clientX, e.clientY, side);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.3 : -0.3;
    applyZoom(zoom + delta);
  };

  const handleHintClick = () => {
    if (paused || failedReason || finished) return;
    const unfound = sceneData.differences.find((d) => !foundIds.includes(d.id));
    if (!unfound) return;
    if (hintTargetId === unfound.id) {
      showTempNotice(`Look for the glowing ${unfound.label}!`);
      return;
    }
    const ok = onUseHint();
    if (!ok) {
      showTempNotice(`Need ${HINT_COST_COINS} coins for a hint`);
      return;
    }
    setHintsUsed((h) => h + 1);
    setHintTargetId(unfound.id);
    gameAudio.playHint();
    showTempNotice(`Hint: Spot the ${unfound.label}`);
  };

  const handleContinue = () => {
    if (!onSpendContinueCoins()) {
      showTempNotice(`Need ${CONTINUE_COST_COINS} coins to continue`);
      return;
    }
    setLives((prev) => Math.min(MAX_LIVES, Math.max(2, prev + 2)));
    if (timerActive) {
      setTimeLeft((t) => Math.max(45, t + 45));
    }
    setFailedReason(null);
    gameAudio.playCoin();
  };

  const dMeta = DIFFICULTY_META[level.difficulty];
  const cMeta = CATEGORY_META[level.category];
  const timePct = Math.max(0, Math.min(100, (timeLeft / level.timeLimitSec) * 100));

  const renderPanel = (side: 'A' | 'B') => {
    const ref = side === 'A' ? boardARef : boardBRef;
    const transformStyle = `translate3d(${pan.x * zoom}%, ${pan.y * zoom}%, 0) scale(${zoom})`;

    return (
      <div
        ref={ref}
        onPointerDown={handlePointerDown(side)}
        onPointerMove={handlePointerMove(side)}
        onPointerUp={handlePointerUp(side)}
        onPointerCancel={handlePointerUp(side)}
        onWheel={handleWheel}
        className={`relative aspect-[10/7] w-full rounded-3xl overflow-hidden border-[3px] border-white shadow-lg bg-sky-50 select-none touch-none ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-crosshair'
        }`}
      >
        <div
          className="absolute inset-0 w-full h-full origin-center transition-transform duration-75 will-change-transform"
          style={{transform: transformStyle}}
        >
          <PuzzleScene level={level} variant={side} sceneData={sceneData} />

          {/* Markers drawn in exact canonical SVG coordinate space */}
          <svg
            viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            {/* Hint beacon */}
            {hintTargetId &&
              (() => {
                const target = sceneData.differences.find((d) => d.id === hintTargetId);
                if (!target) return null;
                return (
                  <g
                    className="animate-hint-pulse"
                    style={{transformOrigin: `${target.cx}px ${target.cy}px`}}
                  >
                    <circle
                      cx={target.cx}
                      cy={target.cy}
                      r={target.ringRadius + 12}
                      fill="#FACC15"
                      fillOpacity={0.22}
                      stroke="#F59E0B"
                      strokeWidth={9}
                      strokeDasharray="18 10"
                    />
                    <circle
                      cx={target.cx}
                      cy={target.cy}
                      r={target.ringRadius - 2}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth={4}
                    />
                  </g>
                );
              })()}

            {/* Found differences (green circle + checkmark on BOTH images) */}
            {sceneData.differences
              .filter((d) => foundIds.includes(d.id))
              .map((spot) => (
                <g
                  key={spot.id}
                  className="animate-ring-found"
                  style={{transformOrigin: `${spot.cx}px ${spot.cy}px`}}
                >
                  <circle
                    cx={spot.cx}
                    cy={spot.cy}
                    r={spot.ringRadius}
                    fill={ringColors.fill}
                    fillOpacity={0.16}
                    stroke="#FFFFFF"
                    strokeWidth={13}
                  />
                  <circle
                    cx={spot.cx}
                    cy={spot.cy}
                    r={spot.ringRadius}
                    fill="none"
                    stroke={ringColors.stroke}
                    strokeWidth={7.5}
                  />
                  <circle
                    cx={spot.cx + spot.ringRadius * 0.72}
                    cy={spot.cy - spot.ringRadius * 0.72}
                    r={16}
                    fill={ringColors.badge}
                    stroke="#FFFFFF"
                    strokeWidth={3.5}
                  />
                  <path
                    d={`M${spot.cx + spot.ringRadius * 0.72 - 7} ${spot.cy - spot.ringRadius * 0.72} l5 5 l10 -10`}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ))}

            {/* Incorrect tap feedback */}
            {wrongMarks
              .filter((w) => w.side === side)
              .map((w) => (
                <g
                  key={w.id}
                  className="animate-ring-wrong"
                  style={{transformOrigin: `${w.x}px ${w.y}px`}}
                >
                  <circle
                    cx={w.x}
                    cy={w.y}
                    r={36}
                    fill="#EF4444"
                    fillOpacity={0.18}
                    stroke="#EF4444"
                    strokeWidth={7}
                  />
                  <path
                    d={`M${w.x - 14} ${w.y - 14} L${w.x + 14} ${w.y + 14} M${w.x + 14} ${w.y - 14} L${w.x - 14} ${w.y + 14}`}
                    stroke="#EF4444"
                    strokeWidth={8}
                    strokeLinecap="round"
                  />
                </g>
              ))}
          </svg>

          {/* Floating discovery callout */}
          {callouts
            .filter((c) => c.side === side)
            .map((c) => (
              <div
                key={c.id}
                className="pointer-events-none absolute animate-float-up bg-emerald-600 text-white font-display font-bold text-xs sm:text-sm px-2.5 py-1 rounded-xl shadow-lg whitespace-nowrap"
                style={{
                  left: `${(c.x / SCENE_WIDTH) * 100}%`,
                  top: `${(c.y / SCENE_HEIGHT) * 100}%`,
                }}
              >
                {c.text}
              </div>
            ))}
        </div>

        {/* Corner picture label */}
        <span
          className={`pointer-events-none absolute top-2.5 left-2.5 font-display font-bold text-xs px-2.5 py-1 rounded-xl shadow-xs text-white ${
            side === 'A' ? 'bg-slate-900/75' : 'bg-blue-600/90'
          }`}
        >
          {side}
        </span>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-gradient-to-b from-sky-50 via-white to-amber-50/40">
      {/* Top compact game HUD */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                gameAudio.playClick();
                setPaused(true);
              }}
              className="btn-tactile btn-surface w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 cursor-pointer shrink-0"
              aria-label="Pause game"
            >
              <Pause className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="font-display font-bold text-slate-900 text-sm sm:text-base truncate leading-tight">
                {level.isDaily ? level.title : `Lv. ${level.id}: ${level.title}`}
              </p>
              <p className="text-[11px] font-bold text-slate-500 truncate leading-tight">
                {cMeta.shortLabel} · {dMeta.label}
              </p>
            </div>
          </div>

          {/* Center status: Differences Found & Lives */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-xl px-2.5 sm:px-3 py-1">
              <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
              <span className="font-display font-bold text-emerald-800 text-sm sm:text-base tabular-nums whitespace-nowrap">
                {foundIds.length}/{totalDiffs}
              </span>
            </div>

            {relaxedMode ? (
              <div
                className="flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-xl px-2.5 py-1 text-rose-600 font-display font-bold text-xs"
                aria-label="Unlimited lives (Relaxed Mode)"
              >
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                <InfinityIcon className="w-4 h-4" />
              </div>
            ) : (
              <div className="flex items-center gap-0.5 sm:gap-1" aria-label={`${lives} lives left`}>
                {Array.from({length: MAX_LIVES}).map((_, idx) => (
                  <Heart
                    key={idx}
                    className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 ${
                      idx < lives
                        ? 'text-rose-500 fill-rose-500 scale-100'
                        : 'text-slate-300 fill-slate-100 scale-90'
                    }`}
                  />
                ))}
              </div>
            )}

            {timerActive && (
              <div
                className={`hidden sm:flex items-center gap-1.5 rounded-xl px-2.5 py-1 border font-display font-bold text-sm tabular-nums ${
                  timeLeft <= 20
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-sky-50 border-sky-200 text-sky-700'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            )}
          </div>

          {/* Right quick coins + sound */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-xl px-2.5 py-1">
              <Coins className="w-4 h-4 text-amber-500" />
              <span className="font-display font-bold text-slate-800 text-sm tabular-nums">
                {progress.coins}
              </span>
            </div>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? 'Mute sound' : 'Unmute sound'}
              className="btn-tactile btn-surface w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 cursor-pointer shrink-0"
            >
              {soundOn ? <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" /> : <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />}
            </button>
          </div>
        </div>

        {/* Optional countdown progress strip */}
        {timerActive && (
          <div className="w-full h-1.5 bg-slate-100 overflow-hidden">
            <div
              className={`h-full transition-all duration-700 ${
                timePct <= 22 ? 'bg-rose-500' : timePct <= 48 ? 'bg-amber-400' : 'bg-emerald-500'
              }`}
              style={{width: `${timePct}%`}}
            />
          </div>
        )}
      </header>

      {/* Main picture boards area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-5 py-3 sm:py-4 flex flex-col justify-center gap-3">
        {/* Progress readout line with visual spot dots */}
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2.5">
            <p className="font-display font-bold text-slate-700 text-sm sm:text-base tabular-nums whitespace-nowrap">
              {foundIds.length}/{totalDiffs} Found
            </p>
            <div className="flex items-center gap-1" aria-hidden="true">
              {sceneData.differences.map((spot) => {
                const isFound = foundIds.includes(spot.id);
                return (
                  <span
                    key={spot.id}
                    className="w-3 h-3 rounded-full border-2 transition-all duration-200"
                    style={{
                      backgroundColor: isFound ? ringColors.stroke : '#FFFFFF',
                      borderColor: isFound ? ringColors.stroke : '#CBD5E1',
                    }}
                  />
                );
              })}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {timerActive && (
              <span className="sm:hidden font-display font-bold text-xs text-sky-700 tabular-nums flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {formatTime(timeLeft)}
              </span>
            )}
            <span className="text-xs font-bold text-slate-500 hidden sm:inline">
              {zoom > 1 ? 'Drag to pan · Tap differences' : 'Tap differences on either picture'}
            </span>
          </div>
        </div>

        {/* Side-by-side on landscape/desktop, vertical stack on narrow phones */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 items-center ${
            shaking ? 'animate-board-shake' : ''
          }`}
        >
          {renderPanel('A')}
          {renderPanel('B')}
        </div>

        {/* Notification toast */}
        {notice && (
          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 bg-slate-900/90 text-white font-display font-semibold text-sm px-4 py-2 rounded-2xl shadow-lg whitespace-nowrap animate-pop-in">
            {notice}
          </div>
        )}
      </main>

      {/* Bottom tactile controls bar */}
      <footer className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 py-2.5 px-3 sm:px-5">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
          {/* Zoom controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => applyZoom(zoom - 0.5)}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              className="btn-tactile btn-surface w-11 h-11 rounded-2xl flex items-center justify-center text-slate-700 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => applyZoom(1)}
              className="btn-tactile btn-surface h-11 px-3 rounded-2xl font-display font-bold text-slate-700 text-xs sm:text-sm tabular-nums cursor-pointer flex items-center gap-1"
              aria-label="Reset zoom"
            >
              <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
              <span>{zoom.toFixed(1)}×</span>
            </button>
            <button
              type="button"
              onClick={() => applyZoom(zoom + 0.5)}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              className="btn-tactile btn-surface w-11 h-11 rounded-2xl flex items-center justify-center text-slate-700 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
          </div>

          {/* Primary Hint button */}
          <button
            type="button"
            onClick={handleHintClick}
            className="btn-tactile btn-amber h-11 sm:h-12 px-5 sm:px-6 rounded-2xl text-white font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Lightbulb className="w-5 h-5 fill-white/30" />
            <span>
              Hint {progress.hints > 0 ? `(${progress.hints})` : `(${HINT_COST_COINS})`}
            </span>
          </button>

          {/* Restart quick button */}
          <button
            type="button"
            onClick={() => {
              gameAudio.playClick();
              resetLevel();
            }}
            aria-label="Restart level"
            className="btn-tactile btn-surface w-11 h-11 rounded-2xl flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </footer>

      {/* Pause modal */}
      {paused && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-[2rem] p-6 shadow-2xl border-2 border-slate-100 animate-pop-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-slate-900 text-2xl">Paused</h2>
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
                aria-label="Close pause menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mb-5">
              <button
                type="button"
                onClick={onToggleSound}
                className={`py-2.5 px-3 rounded-2xl border font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer ${
                  soundOn
                    ? 'bg-blue-50 border-blue-200 text-blue-700'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                <span>Sound {soundOn ? 'On' : 'Off'}</span>
              </button>
              <button
                type="button"
                onClick={onToggleTimer}
                className={`py-2.5 px-3 rounded-2xl border font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer ${
                  timerActive
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>Timer {timerActive ? 'On' : 'Off'}</span>
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  gameAudio.playClick();
                  setPaused(false);
                }}
                className="btn-tactile btn-emerald w-full py-3.5 rounded-2xl text-white font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-white" />
                <span>Resume</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  gameAudio.playClick();
                  resetLevel();
                }}
                className="btn-tactile btn-blue w-full py-3 rounded-2xl text-white font-display font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart Level</span>
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onExitLevels}
                  className="btn-tactile btn-surface py-2.5 rounded-2xl text-slate-700 font-display font-semibold cursor-pointer"
                >
                  Levels
                </button>
                <button
                  type="button"
                  onClick={onExitHome}
                  className="btn-tactile btn-surface py-2.5 rounded-2xl text-slate-700 font-display font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Out of Lives / Time Up modal */}
      {failedReason && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-[2rem] p-6 shadow-2xl border-2 border-rose-100 text-center animate-pop-in">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-100 text-rose-500 flex items-center justify-center mb-3">
              {failedReason === 'lives' ? (
                <Heart className="w-8 h-8" />
              ) : (
                <Clock className="w-8 h-8" />
              )}
            </div>
            <h2 className="font-display font-bold text-slate-900 text-2xl">
              {failedReason === 'lives' ? 'Out of Lives' : 'Time Is Up'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 font-semibold">
              You spotted {foundIds.length} of {totalDiffs} differences!
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                disabled={progress.coins < CONTINUE_COST_COINS}
                onClick={handleContinue}
                className="btn-tactile btn-amber w-full py-3.5 rounded-2xl text-white font-display font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <Coins className="w-4 h-4" />
                <span>Continue (+2 Lives) · {CONTINUE_COST_COINS}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  gameAudio.playClick();
                  resetLevel();
                }}
                className="btn-tactile btn-emerald w-full py-3 rounded-2xl text-white font-display font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try Again</span>
              </button>
              <button
                type="button"
                onClick={onExitLevels}
                className="btn-tactile btn-surface w-full py-2.5 rounded-2xl text-slate-700 font-display font-semibold cursor-pointer"
              >
                Back to Levels
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
