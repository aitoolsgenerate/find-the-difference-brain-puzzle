import React, {useState} from 'react';
import {
  Clock,
  Heart,
  Music,
  RotateCcw,
  Settings,
  Smartphone,
  Tag,
  Unlock,
  Volume2,
  X,
} from 'lucide-react';
import {TOTAL_LEVELS} from '../game/levels';
import {GameSettings, RingStyle} from '../game/types';
import {PWAInstallButton} from './PWAControls';

interface SettingsModalProps {
  settings: GameSettings;
  onUpdate: (patch: Partial<GameSettings>) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

const RING_STYLES: {id: RingStyle; label: string; color: string}[] = [
  {id: 'emerald', label: 'Green', color: '#16A34A'},
  {id: 'cyan', label: 'Cyan', color: '#0891B2'},
  {id: 'amber', label: 'Gold', color: '#D97706'},
];

const ToggleRow: React.FC<{
  icon: React.ReactNode;
  title: string;
  desc: string;
  value: boolean;
  onToggle: () => void;
  ariaLabel: string;
}> = ({icon, title, desc, value, onToggle, ariaLabel}) => (
  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-2xl p-3">
    <div className="flex items-center gap-3 min-w-0">
      <span className="shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="font-display font-bold text-slate-800 text-sm truncate">{title}</p>
        <p className="text-xs font-semibold text-slate-500 truncate">{desc}</p>
      </div>
    </div>
    <button
      type="button"
      onClick={onToggle}
      className={`w-13 h-7 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
        value ? 'bg-emerald-500' : 'bg-slate-300'
      }`}
      aria-label={ariaLabel}
      aria-pressed={value}
    >
      <span
        className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${
          value ? 'translate-x-6' : 'translate-x-0'
        }`}
      />
    </button>
  </div>
);

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onUpdate,
  onResetProgress,
  onClose,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-md max-h-[88vh] bg-white rounded-[2rem] shadow-2xl border-2 border-slate-100 flex flex-col overflow-hidden animate-pop-in">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center">
              <Settings className="w-5 h-5" />
            </div>
            <h2 className="font-display font-bold text-slate-900 text-2xl">Settings & Options</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-soft p-5 flex flex-col gap-2.5">
          <ToggleRow
            icon={<Volume2 className="w-5 h-5 text-blue-600" />}
            title="Sound Effects"
            desc="Chimes, clicks, and win fanfare"
            value={settings.sfxEnabled}
            onToggle={() => onUpdate({sfxEnabled: !settings.sfxEnabled})}
            ariaLabel="Toggle sound effects"
          />

          {/* Music Toggle + Volume */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Music className="w-5 h-5 text-violet-600 shrink-0" />
                <div>
                  <p className="font-display font-bold text-slate-800 text-sm">Background Music</p>
                  <p className="text-xs font-semibold text-slate-500">Gentle relaxing melody loop</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onUpdate({musicEnabled: !settings.musicEnabled})}
                className={`w-13 h-7 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                  settings.musicEnabled ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
                aria-label="Toggle background music"
                aria-pressed={settings.musicEnabled}
              >
                <span
                  className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${
                    settings.musicEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
            {settings.musicEnabled && (
              <div className="flex items-center gap-3 px-1">
                <span className="text-xs font-bold text-slate-500">Volume</span>
                <input
                  type="range"
                  min={0.05}
                  max={1}
                  step={0.05}
                  value={settings.musicVolume}
                  onChange={(e) => onUpdate({musicVolume: parseFloat(e.target.value)})}
                  className="flex-1 accent-violet-600 cursor-pointer"
                />
                <span className="text-xs font-bold text-slate-700 w-9 text-right tabular-nums">
                  {Math.round(settings.musicVolume * 100)}%
                </span>
              </div>
            )}
          </div>

          <ToggleRow
            icon={<Clock className="w-5 h-5 text-amber-500" />}
            title="Countdown Timer"
            desc="Add time pressure challenge"
            value={settings.timerEnabled}
            onToggle={() => onUpdate({timerEnabled: !settings.timerEnabled})}
            ariaLabel="Toggle countdown timer"
          />

          <ToggleRow
            icon={<Heart className="w-5 h-5 text-rose-500" />}
            title="Relaxed Mode"
            desc="Unlimited lives (great for casual play)"
            value={settings.relaxedMode}
            onToggle={() => onUpdate({relaxedMode: !settings.relaxedMode})}
            ariaLabel="Toggle relaxed mode"
          />

          <ToggleRow
            icon={<Tag className="w-5 h-5 text-emerald-600" />}
            title="Show Object Labels"
            desc="Show item name when found"
            value={settings.showLabelsOnFind}
            onToggle={() => onUpdate({showLabelsOnFind: !settings.showLabelsOnFind})}
            ariaLabel="Toggle object labels"
          />

          <ToggleRow
            icon={<Smartphone className="w-5 h-5 text-sky-600" />}
            title="Vibration Feedback"
            desc="Subtle buzz on mobile taps"
            value={settings.vibrationEnabled}
            onToggle={() => onUpdate({vibrationEnabled: !settings.vibrationEnabled})}
            ariaLabel="Toggle vibration"
          />

          {/* Discovery Circle Color Picker */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3">
            <p className="font-display font-bold text-slate-800 text-sm mb-2">Found Circle Color</p>
            <div className="grid grid-cols-3 gap-2">
              {RING_STYLES.map((rs) => {
                const active = settings.ringStyle === rs.id;
                return (
                  <button
                    key={rs.id}
                    type="button"
                    onClick={() => onUpdate({ringStyle: rs.id})}
                    className={`py-2 px-2 rounded-xl border-2 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      active ? 'bg-white border-slate-800 text-slate-900 shadow-xs' : 'bg-white/70 border-slate-200 text-slate-600'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white shadow-xs"
                      style={{backgroundColor: rs.color}}
                    />
                    <span>{rs.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <ToggleRow
            icon={<Unlock className="w-5 h-5 text-violet-600" />}
            title={`Unlock All ${TOTAL_LEVELS} Stages`}
            desc="Open every theme & stage immediately"
            value={settings.unlockAllStages}
            onToggle={() => onUpdate({unlockAllStages: !settings.unlockAllStages})}
            ariaLabel="Toggle unlock all stages"
          />

          <div className="pt-1 flex justify-center">
            <PWAInstallButton className="w-full" />
          </div>

          {/* Reset progress with safe in-app confirmation */}
          <div className="border-t border-slate-200 pt-3 mt-1">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="w-full py-2.5 rounded-2xl text-rose-600 hover:bg-rose-50 font-bold text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Saved Progress</span>
              </button>
            ) : (
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-center">
                <p className="text-xs font-bold text-rose-700 mb-2.5">
                  Reset all coins, stars, unlocked stages, and badges?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmReset(false);
                      onResetProgress();
                    }}
                    className="py-2 rounded-xl bg-rose-600 text-white font-display font-bold text-xs cursor-pointer"
                  >
                    Yes, Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-display font-bold text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="btn-tactile btn-blue w-full py-3 rounded-2xl text-white font-display font-bold cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
