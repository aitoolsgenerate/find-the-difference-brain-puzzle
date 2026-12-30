import React, {useMemo} from 'react';

const COLORS = ['#F59E0B', '#22C55E', '#3B82F6', '#EC4899', '#8B5CF6', '#EF4444', '#14B8A6'];

export const ConfettiBurst: React.FC<{active: boolean}> = ({active}) => {
  const pieces = useMemo(
    () =>
      Array.from({length: 44}).map((_, i) => {
        const left = (i / 44) * 100 + ((i * 37) % 7) - 3;
        const tx = ((i * 29) % 140) - 70;
        const delay = ((i * 13) % 10) * 0.06;
        const dur = 1.9 + ((i * 17) % 10) * 0.14;
        const color = COLORS[i % COLORS.length];
        const size = 8 + (i % 4) * 3;
        const isCircle = i % 3 === 0;
        return {id: i, left, tx, delay, dur, color, size, isCircle};
      }),
    [],
  );

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[80] overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece absolute top-0"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.isCircle ? p.size : p.size * 0.55}px`,
              backgroundColor: p.color,
              borderRadius: p.isCircle ? '9999px' : '2px',
              '--tx': `${p.tx}px`,
              '--delay': `${p.delay}s`,
              '--dur': `${p.dur}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
