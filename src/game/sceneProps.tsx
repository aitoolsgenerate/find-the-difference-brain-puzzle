import React from 'react';
import {DiffType} from './types';

export const INK = '#243044';

export type PropKind =
  | 'sofa'
  | 'armchair'
  | 'floorLamp'
  | 'wallClock'
  | 'framedArt'
  | 'bookshelf'
  | 'plantPot'
  | 'cat'
  | 'dog'
  | 'bunny'
  | 'duck'
  | 'fox'
  | 'penguin'
  | 'panda'
  | 'frog'
  | 'dino'
  | 'robot'
  | 'monster'
  | 'mug'
  | 'teapot'
  | 'cake'
  | 'cupcake'
  | 'apple'
  | 'watermelon'
  | 'pineapple'
  | 'iceCream'
  | 'pizzaSlice'
  | 'teddyBear'
  | 'blocks'
  | 'toyTrain'
  | 'beachBall'
  | 'balloon'
  | 'rocket'
  | 'giftBox'
  | 'flower'
  | 'sunflower'
  | 'mushroom'
  | 'birdhouse'
  | 'wateringCan'
  | 'tree'
  | 'pineTree'
  | 'palmTree'
  | 'umbrella'
  | 'sandcastle'
  | 'sailboat'
  | 'crab'
  | 'surfboard'
  | 'car'
  | 'scooter'
  | 'bus'
  | 'hotAirBalloon'
  | 'streetLamp'
  | 'shoppingBag'
  | 'bird'
  | 'butterfly'
  | 'cloud'
  | 'sun'
  | 'bed'
  | 'nightLamp'
  | 'hat'
  | 'guitar'
  | 'raceCar'
  | 'policeCar'
  | 'jeep'
  | 'trafficLight'
  | 'racingFlag'
  | 'trophy'
  | 'parrot'
  | 'owl'
  | 'flamingo'
  | 'peacock'
  | 'toucan'
  | 'nest'
  | 'cottage'
  | 'castle'
  | 'treehouse'
  | 'windmill'
  | 'mailbox'
  | 'tent'
  | 'dragon'
  | 'babyDragon'
  | 'dragonEgg'
  | 'treasureChest'
  | 'crown'
  | 'shield'
  | 'magicCrystal';

export interface PropRenderOptions {
  kind: PropKind;
  x: number;
  y: number;
  scale?: number;
  color: string;
  altColor: string;
  secondary?: string;
  facing?: 1 | -1;
  diffType?: DiffType | null;
  isVariantB: boolean;
  seedOffset?: number;
}

export const FLIPPABLE_PROPS = new Set<PropKind>([
  'cat',
  'dog',
  'duck',
  'fox',
  'dino',
  'wateringCan',
  'teapot',
  'mug',
  'toyTrain',
  'car',
  'scooter',
  'bus',
  'sailboat',
  'bird',
  'guitar',
  'surfboard',
  'raceCar',
  'policeCar',
  'jeep',
  'parrot',
  'flamingo',
  'toucan',
  'dragon',
  'babyDragon',
  'mailbox',
  'racingFlag',
]);

// Renders a crisp contact shadow beneath grounded objects
const Shadow: React.FC<{rx: number; ry?: number; cy?: number}> = ({rx, ry = 8, cy = 42}) => (
  <ellipse cx={0} cy={cy} rx={rx} ry={ry} fill="#0f172a" opacity={0.14} />
);

// Extra unmistakable accessory badge added in Variant B when diffType === 'extra'
const ExtraBadge: React.FC<{kind: PropKind; variantIdx: number}> = ({kind, variantIdx}) => {
  if (kind === 'cake' || kind === 'cupcake' || kind === 'iceCream') {
    return (
      <g transform="translate(0, -48)">
        <path d="M0 0 Q6 -16 14 -14" stroke="#15803d" strokeWidth={3} fill="none" strokeLinecap="round" />
        <circle cx={0} cy={2} r={9} fill="#ef4444" stroke={INK} strokeWidth={2.5} />
        <circle cx={-3} cy={-1} r={2.5} fill="#fca5a5" />
      </g>
    );
  }
  if (kind === 'flower' || kind === 'sunflower' || kind === 'plantPot' || kind === 'tree') {
    return (
      <g transform="translate(22, -26)">
        <ellipse cx={-6} cy={-4} rx={8} ry={5} fill="#f43f5e" stroke={INK} strokeWidth={2} transform="rotate(-25 -6 -4)" />
        <ellipse cx={6} cy={-4} rx={8} ry={5} fill="#f43f5e" stroke={INK} strokeWidth={2} transform="rotate(25 6 -4)" />
        <ellipse cx={-5} cy={5} rx={6} ry={4} fill="#fb7185" stroke={INK} strokeWidth={1.8} />
        <ellipse cx={5} cy={5} rx={6} ry={4} fill="#fb7185" stroke={INK} strokeWidth={1.8} />
        <rect x={-2} y={-8} width={4} height={17} rx={2} fill={INK} />
      </g>
    );
  }
  if (variantIdx % 2 === 0) {
    // Bright cheerful star sticker / badge
    return (
      <g transform="translate(16, -24)">
        <polygon
          points="0,-13 3.8,-4.2 13,-3.6 6,2.8 8.2,12 0,7.2 -8.2,12 -6,2.8 -13,-3.6 -3.8,-4.2"
          fill="#facc15"
          stroke={INK}
          strokeWidth={2.3}
          strokeLinejoin="round"
        />
      </g>
    );
  }
  // Cute bow tie / ribbon bow
  return (
    <g transform="translate(0, -18)">
      <path d="M0 0 L-16 -9 L-16 9 Z" fill="#ec4899" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M0 0 L16 -9 L16 9 Z" fill="#ec4899" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <circle cx={0} cy={0} r={5} fill="#fbcfe8" stroke={INK} strokeWidth={2.2} />
    </g>
  );
};

export const SceneProp: React.FC<PropRenderOptions> = ({
  kind,
  x,
  y,
  scale = 1,
  color,
  altColor,
  secondary = '#fef08a',
  facing = 1,
  diffType = null,
  isVariantB,
  seedOffset = 0,
}) => {
  const activeDiff = isVariantB ? diffType : null;

  if (activeDiff === 'missing') {
    return null;
  }

  const mainCol = activeDiff === 'color' ? altColor : color;
  const flipDir = activeDiff === 'flip' ? -facing : facing;
  const finalScale = activeDiff === 'scale' ? scale * (seedOffset % 2 === 0 ? 1.32 : 0.72) : scale;
  const isVar = activeDiff === 'variant';
  const showExtra = activeDiff === 'extra';

  const drawBody = () => {
    switch (kind) {
      case 'sofa':
        return (
          <g>
            <Shadow rx={76} ry={10} cy={40} />
            <rect x={-64} y={-24} width={128} height={46} rx={16} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-62} y={2} width={124} height={30} rx={10} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <line x1={0} y1={4} x2={0} y2={30} stroke={INK} strokeWidth={2.5} opacity={0.35} />
            <rect x={-76} y={-8} width={22} height={42} rx={10} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={54} y={-8} width={22} height={42} rx={10} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            {/* Legs */}
            <rect x={-60} y={32} width={9} height={10} rx={3} fill="#78350f" stroke={INK} strokeWidth={2.4} />
            <rect x={51} y={32} width={9} height={10} rx={3} fill="#78350f" stroke={INK} strokeWidth={2.4} />
            {/* Throw pillow */}
            <rect
              x={isVar ? 16 : -44}
              y={-18}
              width={28}
              height={26}
              rx={7}
              fill={isVar ? '#f43f5e' : secondary}
              stroke={INK}
              strokeWidth={2.6}
              transform={isVar ? 'rotate(10 30 -5)' : 'rotate(-10 -30 -5)'}
            />
            <path d="M-50 -16 L50 -16" stroke="#ffffff" strokeWidth={3} opacity={0.28} strokeLinecap="round" />
          </g>
        );

      case 'armchair':
        return (
          <g>
            <Shadow rx={44} ry={9} cy={40} />
            <rect x={-34} y={-24} width={68} height={44} rx={16} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-30} y={6} width={60} height={26} rx={9} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-44} y={-4} width={18} height={38} rx={9} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={26} y={-4} width={18} height={38} rx={9} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-30} y={32} width={8} height={9} rx={2} fill="#78350f" stroke={INK} strokeWidth={2.2} />
            <rect x={22} y={32} width={8} height={9} rx={2} fill="#78350f" stroke={INK} strokeWidth={2.2} />
            {isVar && <circle cx={0} cy={-6} r={9} fill={secondary} stroke={INK} strokeWidth={2.4} />}
          </g>
        );

      case 'bed':
        return (
          <g>
            <Shadow rx={86} ry={10} cy={42} />
            <rect x={-80} y={-36} width={160} height={54} rx={14} fill="#854d0e" stroke={INK} strokeWidth={3.2} />
            <rect x={-74} y={-10} width={148} height={38} rx={8} fill="#f8fafc" stroke={INK} strokeWidth={3} />
            <rect x={-64} y={-24} width={56} height={22} rx={9} fill="#fef3c7" stroke={INK} strokeWidth={2.8} />
            <rect x={8} y={-24} width={56} height={22} rx={9} fill="#fef3c7" stroke={INK} strokeWidth={2.8} />
            <rect x={-76} y={2} width={152} height={36} rx={10} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <path
              d={isVar ? 'M-74 14 Q-40 24 0 14 T74 14' : 'M-74 16 L74 16'}
              stroke={secondary}
              strokeWidth={6}
              fill="none"
              opacity={0.75}
            />
            <rect x={-80} y={28} width={160} height={12} rx={4} fill="#713f12" stroke={INK} strokeWidth={2.8} />
          </g>
        );

      case 'floorLamp':
        return (
          <g>
            <Shadow rx={28} ry={7} cy={62} />
            <ellipse cx={0} cy={60} rx={24} ry={7} fill="#475569" stroke={INK} strokeWidth={2.8} />
            <rect x={-3.5} y={-20} width={7} height={80} fill="#cbd5e1" stroke={INK} strokeWidth={2.6} />
            <polygon
              points={isVar ? '-34,-18 34,-18 16,-56 -16,-56' : '-28,-16 28,-16 22,-54 -22,-54'}
              fill={mainCol}
              stroke={INK}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            <ellipse cx={0} cy={-16} rx={26} ry={5} fill="#fef08a" opacity={0.75} />
            <line x1={-12} y1={-46} x2={-18} y2={-24} stroke="#ffffff" strokeWidth={3} opacity={0.45} strokeLinecap="round" />
          </g>
        );

      case 'nightLamp':
        return (
          <g>
            <Shadow rx={20} ry={6} cy={30} />
            <ellipse cx={0} cy={14} rx={14} ry={16} fill="#f1f5f9" stroke={INK} strokeWidth={2.8} />
            <polygon
              points={isVar ? '-26,-4 26,-4 12,-32 -12,-32' : '-22,-2 22,-2 17,-30 -17,-30'}
              fill={mainCol}
              stroke={INK}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <circle cx={0} cy={12} r={4} fill={secondary} />
          </g>
        );

      case 'wallClock':
        return (
          <g>
            <circle cx={2} cy={4} r={34} fill="#0f172a" opacity={0.14} />
            <circle cx={0} cy={0} r={33} fill={mainCol} stroke={INK} strokeWidth={3.4} />
            <circle cx={0} cy={0} r={25} fill="#fffdf7" stroke={INK} strokeWidth={2.4} />
            {[0, 90, 180, 270].map((deg) => (
              <line
                key={deg}
                x1={0}
                y1={-21}
                x2={0}
                y2={-16}
                stroke={INK}
                strokeWidth={3}
                strokeLinecap="round"
                transform={`rotate(${deg})`}
              />
            ))}
            <line
              x1={0}
              y1={0}
              x2={isVar ? -12 : 0}
              y2={isVar ? -9 : -15}
              stroke={INK}
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            <line
              x1={0}
              y1={0}
              x2={isVar ? 16 : 14}
              y2={isVar ? 11 : -4}
              stroke="#ef4444"
              strokeWidth={2.8}
              strokeLinecap="round"
            />
            <circle cx={0} cy={0} r={3.5} fill={INK} />
          </g>
        );

      case 'framedArt':
        return (
          <g>
            <rect x={-38} y={-28} width={80} height={60} rx={6} fill="#0f172a" opacity={0.14} />
            <rect x={-40} y={-30} width={80} height={60} rx={6} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-31} y={-21} width={62} height={42} rx={2} fill={isVar ? '#e0f2fe' : '#fef3c7'} stroke={INK} strokeWidth={2} />
            {isVar ? (
              <>
                <circle cx={14} cy={-6} r={8} fill="#fbbf24" />
                <polygon points="-31,21 -8,-6 14,21" fill="#0ea5e9" />
                <polygon points="-2,21 16,0 31,21" fill="#0284c7" />
              </>
            ) : (
              <>
                <circle cx={-12} cy={-7} r={7} fill="#f97316" />
                <polygon points="-31,21 -10,-4 12,21" fill="#22c55e" />
                <polygon points="-4,21 16,-8 31,21" fill="#15803d" />
              </>
            )}
          </g>
        );

      case 'bookshelf':
        return (
          <g>
            <Shadow rx={48} ry={8} cy={52} />
            <rect x={-44} y={-50} width={88} height={100} rx={8} fill="#b45309" stroke={INK} strokeWidth={3.2} />
            <rect x={-37} y={-42} width={74} height={26} fill="#fef3c7" stroke={INK} strokeWidth={2} />
            <rect x={-37} y={-10} width={74} height={26} fill="#fef3c7" stroke={INK} strokeWidth={2} />
            <rect x={-37} y={22} width={74} height={22} fill="#fef3c7" stroke={INK} strokeWidth={2} />
            {/* Books top shelf */}
            <rect x={-32} y={-38} width={11} height={22} rx={2} fill={mainCol} stroke={INK} strokeWidth={2} />
            <rect x={-19} y={-34} width={10} height={18} rx={2} fill="#f59e0b" stroke={INK} strokeWidth={2} />
            {!isVar && <rect x={-7} y={-40} width={12} height={24} rx={2} fill="#10b981" stroke={INK} strokeWidth={2} />}
            <rect x={12} y={-36} width={12} height={20} rx={2} fill="#ec4899" stroke={INK} strokeWidth={2} transform="rotate(14 18 -26)" />
            {/* Middle shelf */}
            <circle cx={-18} cy={5} r={9} fill="#38bdf8" stroke={INK} strokeWidth={2} />
            <rect x={4} y={-6} width={12} height={22} rx={2} fill="#ef4444" stroke={INK} strokeWidth={2} />
            <rect x={18} y={-3} width={12} height={19} rx={2} fill="#8b5cf6" stroke={INK} strokeWidth={2} />
            {/* Bottom shelf */}
            <rect x={-30} y={26} width={28} height={18} rx={4} fill={secondary} stroke={INK} strokeWidth={2} />
            <rect x={10} y={25} width={12} height={19} rx={2} fill="#14b8a6" stroke={INK} strokeWidth={2} />
          </g>
        );

      case 'plantPot':
        return (
          <g>
            <Shadow rx={26} ry={7} cy={40} />
            <path
              d="M-6 6 C-28 -10 -34 -32 -12 -36 C-4 -20 -2 -10 -6 6Z"
              fill={isVar ? '#84cc16' : '#22c55e'}
              stroke={INK}
              strokeWidth={2.8}
              strokeLinejoin="round"
            />
            <path
              d="M6 6 C28 -10 34 -32 12 -36 C4 -20 2 -10 6 6Z"
              fill="#16a34a"
              stroke={INK}
              strokeWidth={2.8}
              strokeLinejoin="round"
            />
            <path
              d="M0 8 C-10 -22 -14 -46 0 -52 C14 -46 10 -22 0 8Z"
              fill={isVar ? '#a3e635' : '#4ade80'}
              stroke={INK}
              strokeWidth={2.8}
              strokeLinejoin="round"
            />
            <polygon points="-24,6 24,6 17,38 -17,38" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <rect x={-27} y={2} width={54} height={10} rx={4} fill={mainCol} stroke={INK} strokeWidth={3} />
          </g>
        );

      case 'cat':
        return (
          <g>
            <Shadow rx={30} ry={7} cy={38} />
            {/* Tail */}
            <path
              d={isVar ? 'M22 22 C46 10 48 -18 32 -22' : 'M22 26 C44 26 48 6 38 -2'}
              fill="none"
              stroke={mainCol}
              strokeWidth={11}
              strokeLinecap="round"
            />
            <path
              d={isVar ? 'M22 22 C46 10 48 -18 32 -22' : 'M22 26 C44 26 48 6 38 -2'}
              fill="none"
              stroke={INK}
              strokeWidth={3}
              strokeLinecap="round"
            />
            {/* Body */}
            <ellipse cx={0} cy={16} rx={24} ry={22} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={-2} cy={20} rx={12} ry={13} fill="#fff7ed" opacity={0.9} />
            {/* Ears */}
            <polygon points="-22,-22 -24,-46 -6,-32" fill={mainCol} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <polygon points="10,-28 24,-46 22,-18" fill={mainCol} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <polygon points="-19,-26 -20,-40 -10,-31" fill="#fda4af" />
            <polygon points="12,-29 20,-40 19,-22" fill="#fda4af" />
            {/* Head */}
            <circle cx={0} cy={-16} r={24} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            {/* Eyes */}
            {isVar ? (
              <>
                <path d="M-13 -16 Q-8 -22 -3 -16" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
                <path d="M3 -16 Q8 -22 13 -16" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx={-9} cy={-18} r={4} fill={INK} />
                <circle cx={9} cy={-18} r={4} fill={INK} />
                <circle cx={-10.5} cy={-19.5} r={1.4} fill="#fff" />
                <circle cx={7.5} cy={-19.5} r={1.4} fill="#fff" />
              </>
            )}
            <polygon points="0,-10 -4,-14 4,-14" fill="#fb7185" />
            <path d="M-6 -6 Q0 -1 6 -6" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
            <circle cx={-15} cy={-10} r={4} fill="#fda4af" opacity={0.55} />
            <circle cx={15} cy={-10} r={4} fill="#fda4af" opacity={0.55} />
          </g>
        );

      case 'dog':
        return (
          <g>
            <Shadow rx={34} ry={7} cy={38} />
            <path d="M24 22 Q44 6 36 -10" stroke={mainCol} strokeWidth={10} fill="none" strokeLinecap="round" />
            <ellipse cx={0} cy={17} rx={26} ry={21} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            {/* Collar */}
            <rect x={-16} y={-2} width={32} height={8} rx={4} fill={isVar ? '#22c55e' : '#ef4444'} stroke={INK} strokeWidth={2.4} />
            <circle cx={0} cy={8} r={5} fill="#facc15" stroke={INK} strokeWidth={2} />
            {/* Floppy ears */}
            <ellipse cx={-25} cy={-12} rx={9} ry={18} fill={secondary} stroke={INK} strokeWidth={3} transform="rotate(14 -25 -12)" />
            <ellipse cx={25} cy={-12} rx={9} ry={18} fill={secondary} stroke={INK} strokeWidth={3} transform="rotate(-14 25 -12)" />
            {/* Head */}
            <circle cx={0} cy={-18} r={24} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={0} cy={-10} rx={12} ry={9} fill="#fef3c7" stroke={INK} strokeWidth={2} />
            <ellipse cx={0} cy={-14} rx={5.5} ry={4} fill={INK} />
            <circle cx={-9} cy={-23} r={4} fill={INK} />
            <circle cx={9} cy={-23} r={4} fill={INK} />
            <circle cx={-10} cy={-24.5} r={1.4} fill="#fff" />
            <circle cx={8} cy={-24.5} r={1.4} fill="#fff" />
            <path d="M-5 -6 Q0 -1 5 -6" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
            {isVar && <ellipse cx={0} cy={-2} rx={4} ry={6} fill="#fb7185" stroke={INK} strokeWidth={1.8} />}
          </g>
        );

      case 'bunny':
        return (
          <g>
            <Shadow rx={28} ry={7} cy={38} />
            <ellipse cx={-10} cy={-44} rx={8} ry={22} fill={mainCol} stroke={INK} strokeWidth={3} transform="rotate(-8 -10 -44)" />
            <ellipse cx={10} cy={-44} rx={8} ry={22} fill={mainCol} stroke={INK} strokeWidth={3} transform={isVar ? 'rotate(28 10 -44)' : 'rotate(8 10 -44)'} />
            <ellipse cx={-10} cy={-44} rx={3.8} ry={14} fill="#fbcfe8" transform="rotate(-8 -10 -44)" />
            <ellipse cx={0} cy={17} rx={22} ry={21} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={0} cy={-14} r={22} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={-8} cy={-16} r={3.6} fill={INK} />
            <circle cx={8} cy={-16} r={3.6} fill={INK} />
            <polygon points="0,-8 -4,-12 4,-12" fill="#f472b6" />
            <path d="M-6 -4 Q0 1 6 -4" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
            <circle cx={-14} cy={-9} r={4} fill="#fda4af" opacity={0.5} />
            <circle cx={14} cy={-9} r={4} fill="#fda4af" opacity={0.5} />
          </g>
        );

      case 'duck':
        return (
          <g>
            <Shadow rx={30} ry={7} cy={34} />
            <ellipse cx={-2} cy={14} rx={28} ry={19} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <path d="M-16 14 Q-4 2 10 14 Q-4 24 -16 14Z" fill={secondary} stroke={INK} strokeWidth={2.6} />
            <circle cx={14} cy={-14} r={17} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={30} cy={-11} rx={11} ry={6} fill="#f97316" stroke={INK} strokeWidth={2.6} />
            <circle cx={18} cy={-18} r={3.4} fill={INK} />
            <circle cx={19} cy={-19} r={1.2} fill="#fff" />
            {isVar && (
              <path d="M6 -31 L14 -44 L22 -31 Z" fill="#ef4444" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
            )}
          </g>
        );

      case 'fox':
        return (
          <g>
            <Shadow rx={34} ry={7} cy={38} />
            <ellipse cx={-28} cy={22} rx={18} ry={10} fill={mainCol} stroke={INK} strokeWidth={3} transform="rotate(-24 -28 22)" />
            <ellipse cx={-40} cy={16} rx={7} ry={6} fill="#fff7ed" />
            <ellipse cx={0} cy={18} rx={23} ry={21} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={0} cy={22} rx={13} ry={12} fill="#fff7ed" />
            <polygon points="-22,-22 -24,-46 -6,-32" fill={mainCol} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <polygon points="8,-30 24,-46 22,-18" fill={mainCol} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <polygon points="0,0 -26,-16 0,-36 26,-16" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <polygon points="0,0 -20,-12 0,-18 20,-12" fill="#fff7ed" />
            <circle cx={0} cy={-2} r={4.5} fill={INK} />
            <circle cx={-10} cy={-20} r={3.6} fill={INK} />
            <circle cx={10} cy={-20} r={3.6} fill={INK} />
            {isVar && <rect x={-16} y={-2} width={32} height={8} rx={4} fill="#3b82f6" stroke={INK} strokeWidth={2.2} />}
          </g>
        );

      case 'penguin':
        return (
          <g>
            <Shadow rx={28} ry={7} cy={40} />
            <ellipse cx={-12} cy={38} rx={11} ry={6} fill="#f97316" stroke={INK} strokeWidth={2.6} />
            <ellipse cx={12} cy={38} rx={11} ry={6} fill="#f97316" stroke={INK} strokeWidth={2.6} />
            <ellipse cx={-28} cy={8} rx={8} ry={20} fill={mainCol} stroke={INK} strokeWidth={3} transform="rotate(24 -28 8)" />
            <ellipse cx={28} cy={8} rx={8} ry={20} fill={mainCol} stroke={INK} strokeWidth={3} transform="rotate(-24 28 8)" />
            <ellipse cx={0} cy={6} rx={26} ry={34} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={0} cy={12} rx={17} ry={24} fill="#ffffff" />
            <circle cx={-9} cy={-12} r={4} fill={INK} />
            <circle cx={9} cy={-12} r={4} fill={INK} />
            <polygon points="-8,-4 8,-4 0,6" fill="#f97316" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
            {isVar && (
              <path d="M-20 4 Q0 12 20 4 L20 12 Q0 20 -20 12 Z" fill="#ef4444" stroke={INK} strokeWidth={2.4} />
            )}
          </g>
        );

      case 'panda':
        return (
          <g>
            <Shadow rx={32} ry={7} cy={38} />
            <circle cx={-20} cy={-34} r={10} fill={mainCol} stroke={INK} strokeWidth={3} />
            <circle cx={20} cy={-34} r={10} fill={mainCol} stroke={INK} strokeWidth={3} />
            <ellipse cx={0} cy={18} rx={26} ry={22} fill="#f8fafc" stroke={INK} strokeWidth={3.2} />
            <ellipse cx={0} cy={10} rx={28} ry={10} fill={mainCol} />
            <circle cx={0} cy={-16} r={25} fill="#f8fafc" stroke={INK} strokeWidth={3.2} />
            <ellipse cx={-10} cy={-16} rx={8} ry={10} fill={mainCol} transform="rotate(-18 -10 -16)" />
            <ellipse cx={10} cy={-16} rx={8} ry={10} fill={mainCol} transform="rotate(18 10 -16)" />
            <circle cx={-9} cy={-17} r={3} fill="#fff" />
            <circle cx={9} cy={-17} r={3} fill="#fff" />
            <ellipse cx={0} cy={-6} rx={5} ry={3.5} fill={INK} />
            {isVar && <rect x={-26} y={-24} width={52} height={10} rx={4} fill="#22c55e" stroke={INK} strokeWidth={2.4} />}
          </g>
        );

      case 'frog':
        return (
          <g>
            <Shadow rx={30} ry={7} cy={32} />
            <ellipse cx={-20} cy={22} rx={12} ry={9} fill={mainCol} stroke={INK} strokeWidth={3} />
            <ellipse cx={20} cy={22} rx={12} ry={9} fill={mainCol} stroke={INK} strokeWidth={3} />
            <ellipse cx={0} cy={8} rx={28} ry={24} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={0} cy={16} rx={18} ry={12} fill="#dcfce7" />
            <circle cx={-14} cy={-18} r={12} fill={mainCol} stroke={INK} strokeWidth={3} />
            <circle cx={14} cy={-18} r={12} fill={mainCol} stroke={INK} strokeWidth={3} />
            <circle cx={-14} cy={-18} r={6} fill="#fff" stroke={INK} strokeWidth={2} />
            <circle cx={14} cy={-18} r={6} fill="#fff" stroke={INK} strokeWidth={2} />
            <circle cx={-13} cy={-18} r={3} fill={INK} />
            <circle cx={15} cy={-18} r={3} fill={INK} />
            <path d={isVar ? 'M-12 2 Q0 12 12 2' : 'M-14 0 Q0 6 14 0'} stroke={INK} strokeWidth={2.8} fill="none" strokeLinecap="round" />
            {isVar && (
              <polygon points="-8,-26 -4,-38 0,-30 4,-38 8,-26" fill="#facc15" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
            )}
          </g>
        );

      case 'dino':
        return (
          <g>
            <Shadow rx={36} ry={8} cy={40} />
            <path d="M-18 22 Q-46 18 -46 0" stroke={mainCol} strokeWidth={14} fill="none" strokeLinecap="round" />
            <ellipse cx={-2} cy={16} rx={28} ry={24} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={8} cy={22} rx={14} ry={15} fill="#fef08a" />
            <polygon points="-24,0 -34,-8 -20,-12" fill={secondary} stroke={INK} strokeWidth={2.2} />
            <polygon points="-14,-16 -24,-24 -8,-28" fill={secondary} stroke={INK} strokeWidth={2.2} />
            <ellipse cx={16} cy={-22} rx={22} ry={17} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={22} cy={-26} r={4} fill={INK} />
            <circle cx={23} cy={-27.5} r={1.3} fill="#fff" />
            <path d="M12 -14 Q26 -10 34 -16" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />
            {isVar && (
              <g>
                <circle cx={21} cy={-26} r={8.5} fill="none" stroke="#1e293b" strokeWidth={3} />
                <line x1={4} y1={-26} x2={12.5} y2={-26} stroke="#1e293b" strokeWidth={3} />
              </g>
            )}
          </g>
        );

      case 'robot':
        return (
          <g>
            <Shadow rx={30} ry={7} cy={44} />
            <line x1={0} y1={-36} x2={0} y2={-52} stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
            <circle cx={0} cy={-55} r={isVar ? 9 : 6} fill={isVar ? '#22c55e' : '#ef4444'} stroke={INK} strokeWidth={2.5} />
            <rect x={-26} y={-4} width={52} height={42} rx={10} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-14} y={6} width={28} height={18} rx={5} fill="#e0f2fe" stroke={INK} strokeWidth={2.4} />
            <circle cx={-5} cy={15} r={3.5} fill="#ef4444" />
            <circle cx={5} cy={15} r={3.5} fill="#22c55e" />
            <rect x={-28} y={-38} width={56} height={32} rx={10} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-20} y={-30} width={40} height={16} rx={6} fill="#0f172a" />
            <circle cx={-9} cy={-22} r={4.5} fill={secondary} />
            <circle cx={9} cy={-22} r={4.5} fill={secondary} />
            <rect x={-16} y={38} width={10} height={8} rx={3} fill="#64748b" stroke={INK} strokeWidth={2.2} />
            <rect x={6} y={38} width={10} height={8} rx={3} fill="#64748b" stroke={INK} strokeWidth={2.2} />
          </g>
        );

      case 'monster':
        return (
          <g>
            <Shadow rx={32} ry={8} cy={40} />
            <polygon points="-22,-22 -30,-44 -8,-30" fill={secondary} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <polygon points="22,-22 30,-44 8,-30" fill={secondary} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <rect x={-28} y={-28} width={56} height={64} rx={28} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            {isVar ? (
              <circle cx={0} cy={-4} r={13} fill="#fff" stroke={INK} strokeWidth={2.8} />
            ) : (
              <>
                <circle cx={-10} cy={-4} r={8.5} fill="#fff" stroke={INK} strokeWidth={2.6} />
                <circle cx={10} cy={-4} r={8.5} fill="#fff" stroke={INK} strokeWidth={2.6} />
              </>
            )}
            <circle cx={isVar ? 0 : -10} cy={-4} r={4} fill={INK} />
            {!isVar && <circle cx={10} cy={-4} r={4} fill={INK} />}
            <rect x={-16} y={14} width={32} height={11} rx={5.5} fill="#1e293b" />
            <polygon points="-8,14 -4,21 0,14" fill="#fff" />
            <polygon points="4,14 8,21 12,14" fill="#fff" />
          </g>
        );

      case 'mug':
        return (
          <g>
            <Shadow rx={24} ry={6} cy={30} />
            <path d="M18 -6 C36 -6 36 20 18 20" fill="none" stroke={mainCol} strokeWidth={8} strokeLinecap="round" />
            <path d="M18 -6 C36 -6 36 20 18 20" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
            <rect x={-22} y={-14} width={44} height={44} rx={8} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={0} cy={-14} rx={22} ry={6} fill="#78350f" stroke={INK} strokeWidth={2.8} />
            {isVar ? (
              <path d="M-8 6 Q0 -4 8 6 Q0 18 -8 6Z" fill="#fde047" stroke={INK} strokeWidth={2} />
            ) : (
              <circle cx={-2} cy={8} r={7} fill="#ffffff" opacity={0.35} />
            )}
            <path d="M-6 -26 Q-10 -34 -4 -40" stroke="#94a3b8" strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d="M6 -28 Q2 -36 8 -42" stroke="#94a3b8" strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
        );

      case 'teapot':
        return (
          <g>
            <Shadow rx={30} ry={6} cy={30} />
            <path d="M-24 2 C-42 -8 -44 -20 -34 -24" fill="none" stroke={mainCol} strokeWidth={9} strokeLinecap="round" />
            <path d="M22 -8 C42 -10 42 18 22 18" fill="none" stroke={mainCol} strokeWidth={8} strokeLinecap="round" />
            <ellipse cx={0} cy={6} rx={28} ry={22} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={0} cy={-14} rx={16} ry={6} fill={secondary} stroke={INK} strokeWidth={2.8} />
            <circle cx={0} cy={-24} r={6} fill={secondary} stroke={INK} strokeWidth={2.8} />
            {isVar && <circle cx={0} cy={8} r={7} fill={secondary} stroke={INK} strokeWidth={2} />}
          </g>
        );

      case 'cake':
        return (
          <g>
            <Shadow rx={42} ry={8} cy={34} />
            <ellipse cx={0} cy={30} rx={40} ry={9} fill="#e2e8f0" stroke={INK} strokeWidth={2.8} />
            <rect x={-32} y={-8} width={64} height={36} rx={8} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <path d="M-32 4 Q-20 14 -8 4 T16 4 T32 4 L32 -8 Q0 -14 -32 -8 Z" fill="#fff7ed" stroke={INK} strokeWidth={2.6} />
            {/* Candles */}
            <rect x={-14} y={-28} width={7} height={18} rx={2} fill="#38bdf8" stroke={INK} strokeWidth={2} />
            <ellipse cx={-10.5} cy={-34} rx={4.5} ry={7} fill="#facc15" stroke="#ea580c" strokeWidth={1.6} />
            {!isVar && (
              <>
                <rect x={8} y={-28} width={7} height={18} rx={2} fill="#f43f5e" stroke={INK} strokeWidth={2} />
                <ellipse cx={11.5} cy={-34} rx={4.5} ry={7} fill="#facc15" stroke="#ea580c" strokeWidth={1.6} />
              </>
            )}
          </g>
        );

      case 'cupcake':
        return (
          <g>
            <Shadow rx={24} ry={6} cy={32} />
            <polygon points="-22,4 22,4 16,30 -16,30" fill={secondary} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d="M-26 6 C-30 -14 -14 -26 0 -28 C14 -26 30 -14 26 6 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={0} cy={-26} r={isVar ? 9 : 7} fill={isVar ? '#facc15' : '#ef4444'} stroke={INK} strokeWidth={2.4} />
            <rect x={-10} y={-12} width={7} height={3.5} rx={1.5} fill="#fff" transform="rotate(-20 -10 -12)" />
            <rect x={8} y={-8} width={7} height={3.5} rx={1.5} fill="#fde047" transform="rotate(24 8 -8)" />
          </g>
        );

      case 'apple':
        return (
          <g>
            <Shadow rx={22} ry={6} cy={30} />
            <path d="M0 -22 L4 -36" stroke="#78350f" strokeWidth={4.5} strokeLinecap="round" />
            <ellipse cx={12} cy={-28} rx={10} ry={5} fill="#22c55e" stroke={INK} strokeWidth={2.2} transform="rotate(-24 12 -28)" />
            <path d="M0 -20 C-20 -28 -30 -6 -24 14 C-18 30 -4 30 0 26 C4 30 18 30 24 14 C30 -6 20 -28 0 -20Z" fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={-10} cy={-6} rx={5} ry={10} fill="#ffffff" opacity={0.35} transform="rotate(18 -10 -6)" />
            {isVar && <circle cx={10} cy={12} r={5} fill="#78350f" opacity={0.7} />}
          </g>
        );

      case 'watermelon':
        return (
          <g>
            <Shadow rx={36} ry={7} cy={26} />
            <path d="M-38 -8 A38 38 0 0 0 38 -8 Z" fill="#16a34a" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <path d="M-31 -8 A31 31 0 0 0 31 -8 Z" fill={mainCol} stroke={INK} strokeWidth={2} />
            <ellipse cx={-12} cy={4} rx={3} ry={5} fill={INK} />
            <ellipse cx={0} cy={10} rx={3} ry={5} fill={INK} />
            <ellipse cx={12} cy={4} rx={3} ry={5} fill={INK} />
            {isVar && <ellipse cx={-6} cy={-2} rx={3} ry={4} fill={INK} />}
          </g>
        );

      case 'pineapple':
        return (
          <g>
            <Shadow rx={22} ry={6} cy={38} />
            <path d="M0 -18 L-16 -46 L-4 -30 L0 -52 L4 -30 L16 -46 Z" fill="#16a34a" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <ellipse cx={0} cy={10} rx={22} ry={28} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <path d="M-16 0 L16 24 M-16 24 L16 0" stroke="#b45309" strokeWidth={2.6} opacity={0.45} />
            {isVar && <rect x={-16} y={-2} width={32} height={10} rx={5} fill="#0f172a" />}
          </g>
        );

      case 'iceCream':
        return (
          <g>
            <Shadow rx={18} ry={6} cy={44} />
            <polygon points="-18,0 18,0 0,42" fill="#f59e0b" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <circle cx={-10} cy={-8} r={16} fill={secondary} stroke={INK} strokeWidth={3} />
            <circle cx={10} cy={-8} r={16} fill={mainCol} stroke={INK} strokeWidth={3} />
            {!isVar && <circle cx={0} cy={-24} r={15} fill="#a5f3fc" stroke={INK} strokeWidth={3} />}
          </g>
        );

      case 'pizzaSlice':
        return (
          <g>
            <Shadow rx={28} ry={6} cy={32} />
            <polygon points="-32,-18 32,-18 0,34" fill="#fde047" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <path d="M-34 -18 Q0 -30 34 -18 L30 -10 Q0 -20 -30 -10 Z" fill="#d97706" stroke={INK} strokeWidth={3} />
            <circle cx={-10} cy={-4} r={6} fill={mainCol} stroke={INK} strokeWidth={2} />
            <circle cx={10} cy={-2} r={6} fill={mainCol} stroke={INK} strokeWidth={2} />
            {!isVar && <circle cx={0} cy={14} r={5.5} fill={mainCol} stroke={INK} strokeWidth={2} />}
          </g>
        );

      case 'teddyBear':
        return (
          <g>
            <Shadow rx={28} ry={7} cy={40} />
            <circle cx={-18} cy={-30} r={10} fill={mainCol} stroke={INK} strokeWidth={3} />
            <circle cx={18} cy={-30} r={10} fill={mainCol} stroke={INK} strokeWidth={3} />
            <ellipse cx={0} cy={18} rx={24} ry={22} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={0} cy={20} rx={12} ry={12} fill="#fde68a" />
            <circle cx={-26} cy={14} r={9} fill={mainCol} stroke={INK} strokeWidth={3} />
            <circle cx={26} cy={14} r={9} fill={mainCol} stroke={INK} strokeWidth={3} />
            <circle cx={0} cy={-14} r={22} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={0} cy={-8} rx={9} ry={7} fill="#fde68a" />
            <circle cx={0} cy={-10} r={4} fill={INK} />
            <circle cx={-8} cy={-18} r={3.5} fill={INK} />
            <circle cx={8} cy={-18} r={3.5} fill={INK} />
            {isVar && <polygon points="-10,2 10,2 0,10" fill="#ef4444" stroke={INK} strokeWidth={2} />}
          </g>
        );

      case 'blocks':
        return (
          <g>
            <Shadow rx={36} ry={7} cy={34} />
            <rect x={-32} y={0} width={30} height={30} rx={5} fill={mainCol} stroke={INK} strokeWidth={3} />
            <rect x={2} y={0} width={30} height={30} rx={5} fill={secondary} stroke={INK} strokeWidth={3} />
            <rect x={-15} y={-30} width={30} height={30} rx={5} fill={isVar ? '#a855f7' : '#22c55e'} stroke={INK} strokeWidth={3} />
            <text x={-17} y={22} textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">A</text>
            <text x={17} y={22} textAnchor="middle" fontSize="18" fontWeight="800" fill={INK}>B</text>
            <text x={0} y={-8} textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">{isVar ? 'Z' : 'C'}</text>
          </g>
        );

      case 'toyTrain':
        return (
          <g>
            <Shadow rx={42} ry={7} cy={30} />
            <rect x={-34} y={-6} width={58} height={28} rx={6} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-32} y={-30} width={28} height={26} rx={5} fill={secondary} stroke={INK} strokeWidth={3} />
            <rect x={8} y={-24} width={10} height={18} rx={2} fill="#475569" stroke={INK} strokeWidth={2.6} />
            {!isVar && <circle cx={14} cy={-36} r={7} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={2} />}
            <circle cx={-20} cy={22} r={9} fill="#1e293b" stroke={INK} strokeWidth={2.5} />
            <circle cx={10} cy={22} r={9} fill="#1e293b" stroke={INK} strokeWidth={2.5} />
            <circle cx={-20} cy={22} r={3.5} fill="#facc15" />
            <circle cx={10} cy={22} r={3.5} fill="#facc15" />
          </g>
        );

      case 'beachBall':
        return (
          <g>
            <Shadow rx={24} ry={6} cy={30} />
            <circle cx={0} cy={0} r={28} fill="#ffffff" stroke={INK} strokeWidth={3.2} />
            <path d="M0 -28 A28 28 0 0 1 24 14 L0 0 Z" fill={mainCol} stroke={INK} strokeWidth={2} />
            <path d="M-24 14 A28 28 0 0 1 0 -28 L0 0 Z" fill={secondary} stroke={INK} strokeWidth={2} />
            <path d="M24 14 A28 28 0 0 1 -24 14 L0 0 Z" fill={isVar ? '#a855f7' : '#38bdf8'} stroke={INK} strokeWidth={2} />
            <circle cx={0} cy={0} r={6} fill="#fff" stroke={INK} strokeWidth={2.4} />
          </g>
        );

      case 'balloon':
        return (
          <g>
            <path d="M0 24 Q-8 42 4 60" stroke="#64748b" strokeWidth={2.5} fill="none" />
            <polygon points="-5,22 5,22 0,16" fill={mainCol} stroke={INK} strokeWidth={2} />
            <ellipse cx={0} cy={-8} rx={24} ry={29} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={-9} cy={-18} rx={5.5} ry={11} fill="#fff" opacity={0.4} transform="rotate(20 -9 -18)" />
            {isVar && <path d="M-22 -8 Q0 4 22 -8" stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} />}
          </g>
        );

      case 'rocket':
        return (
          <g>
            <polygon points="-18,16 -32,34 -12,30" fill="#ef4444" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <polygon points="18,16 32,34 12,30" fill="#ef4444" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M0 -46 C22 -24 22 10 18 28 L-18 28 C-22 10 -22 -24 0 -46Z" fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={0} cy={-8} r={9.5} fill="#38bdf8" stroke={INK} strokeWidth={2.8} />
            {!isVar && <polygon points="-8,28 8,28 0,48" fill="#facc15" stroke="#ea580c" strokeWidth={2.2} />}
          </g>
        );

      case 'giftBox':
        return (
          <g>
            <Shadow rx={30} ry={7} cy={32} />
            <rect x={-26} y={-8} width={52} height={38} rx={5} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-30} y={-20} width={60} height={14} rx={4} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-6} y={-20} width={12} height={50} fill={secondary} stroke={INK} strokeWidth={2.4} />
            <ellipse cx={-11} cy={-26} rx={10} ry={6} fill={secondary} stroke={INK} strokeWidth={2.4} transform="rotate(-18 -11 -26)" />
            <ellipse cx={11} cy={-26} rx={10} ry={6} fill={secondary} stroke={INK} strokeWidth={2.4} transform="rotate(18 11 -26)" />
            {isVar && <circle cx={14} cy={12} r={5} fill="#fff" opacity={0.85} />}
          </g>
        );

      case 'flower':
        return (
          <g>
            <Shadow rx={18} ry={5} cy={38} />
            <path d="M0 -4 Q-4 18 0 38" stroke="#16a34a" strokeWidth={5.5} fill="none" strokeLinecap="round" />
            <ellipse cx={-11} cy={22} rx={11} ry={6} fill="#22c55e" stroke={INK} strokeWidth={2.2} transform="rotate(-24 -11 22)" />
            {(isVar ? [0, 72, 144, 216, 288] : [0, 60, 120, 180, 240, 300]).map((deg) => (
              <ellipse
                key={deg}
                cx={0}
                cy={-24}
                rx={9}
                ry={13}
                fill={mainCol}
                stroke={INK}
                strokeWidth={2.6}
                transform={`rotate(${deg} 0 -8)`}
              />
            ))}
            <circle cx={0} cy={-8} r={9.5} fill={secondary} stroke={INK} strokeWidth={2.6} />
          </g>
        );

      case 'sunflower':
        return (
          <g>
            <Shadow rx={22} ry={5} cy={44} />
            <rect x={-3.5} y={-8} width={7} height={52} rx={3} fill="#15803d" stroke={INK} strokeWidth={2.4} />
            <ellipse cx={14} cy={20} rx={12} ry={7} fill="#22c55e" stroke={INK} strokeWidth={2.2} transform="rotate(20 14 20)" />
            {Array.from({length: 10}).map((_, i) => (
              <ellipse
                key={i}
                cx={0}
                cy={-34}
                rx={7}
                ry={13}
                fill={mainCol}
                stroke={INK}
                strokeWidth={2.2}
                transform={`rotate(${i * 36} 0 -12)`}
              />
            ))}
            <circle cx={0} cy={-12} r={14} fill={isVar ? '#f97316' : '#78350f'} stroke={INK} strokeWidth={2.8} />
          </g>
        );

      case 'mushroom':
        return (
          <g>
            <Shadow rx={26} ry={6} cy={30} />
            <rect x={-12} y={2} width={24} height={28} rx={9} fill="#fef3c7" stroke={INK} strokeWidth={3} />
            <path d="M-32 4 C-32 -28 32 -28 32 4 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <circle cx={-12} cy={-8} r={5.5} fill="#fff" />
            <circle cx={8} cy={-12} r={6} fill="#fff" />
            {!isVar && <circle cx={14} cy={-1} r={4} fill="#fff" />}
          </g>
        );

      case 'birdhouse':
        return (
          <g>
            <rect x={-4} y={14} width={8} height={36} fill="#78350f" stroke={INK} strokeWidth={2.6} />
            <rect x={-22} y={-14} width={44} height={34} rx={4} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <polygon points="-30,-12 0,-38 30,-12" fill={secondary} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <circle cx={0} cy={0} r={8.5} fill="#1e293b" stroke={INK} strokeWidth={2.4} />
            {isVar && <rect x={-10} y={11} width={20} height={5} rx={2} fill="#facc15" stroke={INK} strokeWidth={2} />}
          </g>
        );

      case 'wateringCan':
        return (
          <g>
            <Shadow rx={28} ry={6} cy={30} />
            <path d="M18 10 L42 -12" stroke={mainCol} strokeWidth={10} strokeLinecap="round" />
            <ellipse cx={45} cy={-15} rx={7} ry={10} fill="#94a3b8" stroke={INK} strokeWidth={2.5} transform="rotate(-35 45 -15)" />
            <path d="M-20 -6 C-38 -6 -38 22 -20 22" fill="none" stroke={mainCol} strokeWidth={7} strokeLinecap="round" />
            <rect x={-22} y={-10} width={44} height={38} rx={7} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            {isVar && <circle cx={0} cy={8} r={7} fill={secondary} stroke={INK} strokeWidth={2} />}
          </g>
        );

      case 'tree':
        return (
          <g>
            <Shadow rx={42} ry={9} cy={62} />
            <rect x={-12} y={10} width={24} height={54} rx={6} fill="#92400e" stroke={INK} strokeWidth={3.2} />
            <circle cx={-24} cy={-10} r={26} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={24} cy={-10} r={26} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={0} cy={-32} r={34} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={-20} cy={-12} r={20} fill={mainCol} />
            <circle cx={20} cy={-12} r={20} fill={mainCol} />
            <circle cx={-12} cy={-40} r={9} fill="#fff" opacity={0.18} />
            {isVar && (
              <>
                <circle cx={-16} cy={-8} r={7} fill="#ef4444" stroke={INK} strokeWidth={2} />
                <circle cx={14} cy={-24} r={7} fill="#ef4444" stroke={INK} strokeWidth={2} />
              </>
            )}
          </g>
        );

      case 'pineTree':
        return (
          <g>
            <Shadow rx={34} ry={8} cy={62} />
            <rect x={-9} y={32} width={18} height={30} rx={3} fill="#78350f" stroke={INK} strokeWidth={3} />
            <polygon points="-42,36 0,-12 42,36" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <polygon points="-34,12 0,-34 34,12" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <polygon points="-24,-12 0,-56 24,-12" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            {isVar && <polygon points="-11,-34 0,-56 11,-34" fill="#ffffff" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />}
          </g>
        );

      case 'palmTree':
        return (
          <g>
            <Shadow rx={34} ry={8} cy={66} />
            <path d="M-8 66 Q6 14 -6 -30" stroke="#a16207" strokeWidth={18} fill="none" strokeLinecap="round" />
            <path d="M-8 66 Q6 14 -6 -30" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d="M-6 -30 Q-40 -52 -56 -16 Q-26 -24 -6 -30Z" fill={mainCol} stroke={INK} strokeWidth={2.8} />
            <path d="M-6 -30 Q30 -54 52 -18 Q22 -24 -6 -30Z" fill={mainCol} stroke={INK} strokeWidth={2.8} />
            <path d="M-6 -30 Q-28 -74 14 -66 Q2 -48 -6 -30Z" fill="#22c55e" stroke={INK} strokeWidth={2.8} />
            <circle cx={-12} cy={-24} r={7} fill="#78350f" stroke={INK} strokeWidth={2} />
            {!isVar && <circle cx={4} cy={-22} r={7} fill="#78350f" stroke={INK} strokeWidth={2} />}
          </g>
        );

      case 'umbrella':
        return (
          <g>
            <Shadow rx={44} ry={8} cy={52} />
            <rect x={-3.5} y={-20} width={7} height={74} fill="#cbd5e1" stroke={INK} strokeWidth={2.6} />
            <path d="M-54 -10 C-50 -58 50 -58 54 -10 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <path d="M-24 -10 C-18 -54 18 -54 24 -10 Z" fill={isVar ? '#facc15' : '#ffffff'} stroke={INK} strokeWidth={2.4} />
            <circle cx={0} cy={-50} r={5} fill={secondary} stroke={INK} strokeWidth={2.2} />
          </g>
        );

      case 'sandcastle':
        return (
          <g>
            <Shadow rx={46} ry={8} cy={36} />
            <rect x={-38} y={-2} width={76} height={36} rx={4} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-42} y={-26} width={22} height={60} rx={3} fill={mainCol} stroke={INK} strokeWidth={3} />
            <rect x={20} y={-26} width={22} height={60} rx={3} fill={mainCol} stroke={INK} strokeWidth={3} />
            <path d="M-10 34 L-10 14 A10 10 0 0 1 10 14 L10 34 Z" fill="#78350f" stroke={INK} strokeWidth={2.6} />
            <line x1={31} y1={-26} x2={31} y2={-48} stroke={INK} strokeWidth={2.8} />
            <polygon points="31,-48 52,-40 31,-32" fill={isVar ? '#22c55e' : '#ef4444'} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
          </g>
        );

      case 'sailboat':
        return (
          <g>
            <path d="M-40 14 L40 14 L26 32 L-26 32 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <line x1={0} y1={14} x2={0} y2={-42} stroke={INK} strokeWidth={4} strokeLinecap="round" />
            <polygon points="2,-38 34,8 2,8" fill="#ffffff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <polygon points="-2,-32 -28,8 -2,8" fill={isVar ? '#facc15' : secondary} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M-48 34 Q-24 28 0 34 T48 34" stroke="#e0f2fe" strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        );

      case 'crab':
        return (
          <g>
            <Shadow rx={30} ry={6} cy={26} />
            <path d="M-24 -6 Q-38 -20 -26 -30" stroke={mainCol} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M24 -6 Q38 -20 26 -30" stroke={mainCol} strokeWidth={8} fill="none" strokeLinecap="round" />
            <ellipse cx={0} cy={6} rx={28} ry={18} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={-10} cy={-16} r={5} fill="#fff" stroke={INK} strokeWidth={2.4} />
            <circle cx={10} cy={-16} r={5} fill="#fff" stroke={INK} strokeWidth={2.4} />
            <circle cx={-10} cy={-16} r={2.2} fill={INK} />
            <circle cx={10} cy={-16} r={2.2} fill={INK} />
            {isVar && <path d="M-10 8 Q0 16 10 8" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />}
          </g>
        );

      case 'surfboard':
        return (
          <g transform="rotate(14)">
            <ellipse cx={0} cy={0} rx={18} ry={46} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <line x1={0} y1={-40} x2={0} y2={40} stroke={isVar ? '#facc15' : '#ffffff'} strokeWidth={6} />
            <rect x={-12} y={-8} width={24} height={8} rx={3} fill={secondary} />
          </g>
        );

      case 'car':
        return (
          <g>
            <Shadow rx={58} ry={8} cy={30} />
            <path d="M-34 -8 L-20 -32 L20 -32 L34 -8 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <path d="M-24 -8 L-14 -25 L0 -25 L0 -8 Z" fill="#bae6fd" stroke={INK} strokeWidth={2.4} />
            <path d="M4 -8 L4 -25 L16 -25 L26 -8 Z" fill="#bae6fd" stroke={INK} strokeWidth={2.4} />
            <rect x={-56} y={-8} width={112} height={32} rx={12} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={-32} cy={24} r={13} fill="#1e293b" stroke={INK} strokeWidth={2.8} />
            <circle cx={32} cy={24} r={13} fill="#1e293b" stroke={INK} strokeWidth={2.8} />
            <circle cx={-32} cy={24} r={5.5} fill="#e2e8f0" />
            <circle cx={32} cy={24} r={5.5} fill="#e2e8f0" />
            <circle cx={50} cy={6} r={5.5} fill="#fef08a" stroke={INK} strokeWidth={2} />
            {isVar && <rect x={-14} y={-40} width={28} height={8} rx={3} fill="#facc15" stroke={INK} strokeWidth={2.2} />}
          </g>
        );

      case 'bus':
        return (
          <g>
            <Shadow rx={66} ry={8} cy={32} />
            <rect x={-64} y={-32} width={128} height={58} rx={12} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-56} y={-20} width={24} height={18} rx={4} fill="#bae6fd" stroke={INK} strokeWidth={2.4} />
            <rect x={-26} y={-20} width={24} height={18} rx={4} fill="#bae6fd" stroke={INK} strokeWidth={2.4} />
            <rect x={4} y={-20} width={24} height={18} rx={4} fill="#bae6fd" stroke={INK} strokeWidth={2.4} />
            <rect x={34} y={-20} width={22} height={18} rx={4} fill="#bae6fd" stroke={INK} strokeWidth={2.4} />
            <line x1={-62} y1={8} x2={62} y2={8} stroke={isVar ? '#ffffff' : secondary} strokeWidth={6} />
            <circle cx={-38} cy={26} r={12} fill="#1e293b" stroke={INK} strokeWidth={2.6} />
            <circle cx={38} cy={26} r={12} fill="#1e293b" stroke={INK} strokeWidth={2.6} />
            <circle cx={-38} cy={26} r={4.5} fill="#e2e8f0" />
            <circle cx={38} cy={26} r={4.5} fill="#e2e8f0" />
          </g>
        );

      case 'scooter':
        return (
          <g>
            <Shadow rx={42} ry={7} cy={30} />
            <circle cx={-28} cy={22} r={12} fill="#1e293b" stroke={INK} strokeWidth={2.6} />
            <circle cx={28} cy={22} r={12} fill="#1e293b" stroke={INK} strokeWidth={2.6} />
            <path d="M-36 16 L24 16 L18 -24 L26 -24" stroke={mainCol} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <rect x={-34} y={-4} width={26} height={10} rx={5} fill="#78350f" stroke={INK} strokeWidth={2.4} />
            <circle cx={28} cy={-26} r={7} fill="#fef08a" stroke={INK} strokeWidth={2.4} />
            {isVar && <rect x={-44} y={-26} width={20} height={18} rx={4} fill={secondary} stroke={INK} strokeWidth={2.4} />}
          </g>
        );

      case 'hotAirBalloon':
        return (
          <g>
            <line x1={-12} y1={22} x2={-8} y2={38} stroke={INK} strokeWidth={2} />
            <line x1={12} y1={22} x2={8} y2={38} stroke={INK} strokeWidth={2} />
            <rect x={-12} y={38} width={24} height={16} rx={3} fill="#b45309" stroke={INK} strokeWidth={2.6} />
            <ellipse cx={0} cy={-10} rx={34} ry={38} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={0} cy={-10} rx={15} ry={38} fill={isVar ? '#facc15' : secondary} stroke={INK} strokeWidth={2.4} />
            <ellipse cx={0} cy={24} rx={12} ry={5} fill="#92400e" stroke={INK} strokeWidth={2.2} />
          </g>
        );

      case 'streetLamp':
        return (
          <g>
            <Shadow rx={18} ry={6} cy={62} />
            <rect x={-5} y={-32} width={10} height={94} rx={3} fill="#334155" stroke={INK} strokeWidth={2.8} />
            <ellipse cx={0} cy={60} rx={16} ry={6} fill="#334155" stroke={INK} strokeWidth={2.6} />
            <circle cx={0} cy={-38} r={16} fill={isVar ? '#fef08a' : mainCol} stroke={INK} strokeWidth={3} />
          </g>
        );

      case 'shoppingBag':
        return (
          <g>
            <Shadow rx={26} ry={6} cy={34} />
            <path d="M-12 -14 C-12 -32 12 -32 12 -14" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            <polygon points="-24,-14 24,-14 28,32 -28,32" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            {isVar ? (
              <circle cx={0} cy={9} r={9} fill={secondary} stroke={INK} strokeWidth={2.2} />
            ) : (
              <path d="M-12 6 Q0 18 12 6" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
            )}
          </g>
        );

      case 'bird':
        return (
          <g>
            <ellipse cx={0} cy={4} rx={22} ry={16} fill={mainCol} stroke={INK} strokeWidth={3} />
            <path d="M-14 4 Q-4 -10 10 4 Q-2 14 -14 4Z" fill={secondary} stroke={INK} strokeWidth={2.4} />
            <polygon points="20,0 34,5 20,10" fill="#f97316" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
            <circle cx={12} cy={-2} r={3.5} fill={INK} />
            {isVar && <line x1={-6} y1={-12} x2={-10} y2={-24} stroke={mainCol} strokeWidth={4} strokeLinecap="round" />}
          </g>
        );

      case 'butterfly':
        return (
          <g>
            <ellipse cx={-16} cy={-8} rx={16} ry={13} fill={mainCol} stroke={INK} strokeWidth={2.6} transform="rotate(-18 -16 -8)" />
            <ellipse cx={16} cy={-8} rx={16} ry={13} fill={mainCol} stroke={INK} strokeWidth={2.6} transform="rotate(18 16 -8)" />
            <ellipse cx={-12} cy={12} rx={11} ry={9} fill={secondary} stroke={INK} strokeWidth={2.4} />
            <ellipse cx={12} cy={12} rx={11} ry={9} fill={secondary} stroke={INK} strokeWidth={2.4} />
            <rect x={-3.5} y={-16} width={7} height={36} rx={3.5} fill={INK} />
            {isVar && (
              <>
                <circle cx={-16} cy={-8} r={5} fill="#ffffff" />
                <circle cx={16} cy={-8} r={5} fill="#ffffff" />
              </>
            )}
          </g>
        );

      case 'cloud':
        return (
          <g>
            <circle cx={-26} cy={6} r={20} fill={isVar ? '#e0f2fe' : '#ffffff'} stroke={INK} strokeWidth={2.4} />
            <circle cx={26} cy={8} r={18} fill={isVar ? '#e0f2fe' : '#ffffff'} stroke={INK} strokeWidth={2.4} />
            <circle cx={0} cy={-6} r={26} fill={isVar ? '#e0f2fe' : '#ffffff'} stroke={INK} strokeWidth={2.4} />
            <rect x={-30} y={2} width={60} height={24} fill={isVar ? '#e0f2fe' : '#ffffff'} />
            <line x1={-30} y1={25} x2={30} y2={25} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
          </g>
        );

      case 'sun':
        return (
          <g>
            {Array.from({length: isVar ? 12 : 8}).map((_, i) => (
              <line
                key={i}
                x1={0}
                y1={-34}
                x2={0}
                y2={-48}
                stroke="#f59e0b"
                strokeWidth={5.5}
                strokeLinecap="round"
                transform={`rotate(${i * (360 / (isVar ? 12 : 8))})`}
              />
            ))}
            <circle cx={0} cy={0} r={26} fill="#fde047" stroke={INK} strokeWidth={3} />
            <circle cx={-8} cy={-4} r={3} fill={INK} />
            <circle cx={8} cy={-4} r={3} fill={INK} />
            <path d="M-9 7 Q0 14 9 7" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />
          </g>
        );

      case 'hat':
        return (
          <g>
            <Shadow rx={32} ry={6} cy={22} />
            <ellipse cx={0} cy={14} rx={36} ry={10} fill={mainCol} stroke={INK} strokeWidth={3} />
            <path d="M-22 14 C-22 -24 22 -24 22 14 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-22} y={4} width={44} height={8} rx={3} fill={isVar ? '#22c55e' : secondary} stroke={INK} strokeWidth={2.2} />
          </g>
        );

      case 'guitar':
        return (
          <g transform="rotate(-18)">
            <rect x={-5} y={-50} width={10} height={46} rx={3} fill="#78350f" stroke={INK} strokeWidth={2.8} />
            <ellipse cx={0} cy={6} rx={19} ry={17} fill={mainCol} stroke={INK} strokeWidth={3} />
            <ellipse cx={0} cy={26} rx={24} ry={20} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={0} cy={10} r={8.5} fill="#1e293b" stroke={INK} strokeWidth={2} />
            {isVar && <circle cx={0} cy={28} r={6} fill={secondary} />}
          </g>
        );

      // ===== CARS & RACING PROPS =====
      case 'raceCar':
        return (
          <g>
            <Shadow rx={64} ry={8} cy={28} />
            {/* Spoiler */}
            <path d="M-54 -4 L-60 -26 L-44 -26 L-40 -4 Z" fill={secondary} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <rect x={-66} y={-30} width={26} height={8} rx={3} fill={secondary} stroke={INK} strokeWidth={2.5} />
            {/* Low sleek body */}
            <path d="M-58 18 L-54 -4 L-22 -10 L6 -26 L36 -10 L60 4 L60 20 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            {/* Racing stripe */}
            <rect x={-48} y={4} width={96} height={8} rx={2} fill={isVar ? '#facc15' : '#ffffff'} opacity={0.9} />
            {/* Helmet / cockpit */}
            <path d="M-12 -10 L4 -22 L22 -10 Z" fill="#bae6fd" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            {/* Big racing wheels */}
            <circle cx={-34} cy={22} r={14} fill="#0f172a" stroke={INK} strokeWidth={2.8} />
            <circle cx={34} cy={22} r={14} fill="#0f172a" stroke={INK} strokeWidth={2.8} />
            <circle cx={-34} cy={22} r={6} fill="#e2e8f0" />
            <circle cx={34} cy={22} r={6} fill="#e2e8f0" />
            {isVar && <circle cx={4} cy={2} r={9} fill="#fff" stroke={INK} strokeWidth={2} />}
            {isVar && <text x={4} y={6} textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>7</text>}
          </g>
        );

      case 'policeCar':
        return (
          <g>
            <Shadow rx={58} ry={8} cy={30} />
            <path d="M-32 -8 L-18 -32 L22 -32 L36 -8 Z" fill="#f8fafc" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <rect x={-14} y={-41} width={28} height={9} rx={4} fill={isVar ? '#ef4444' : '#3b82f6'} stroke={INK} strokeWidth={2.4} />
            <rect x={-14} y={-41} width={14} height={9} rx={4} fill={isVar ? '#3b82f6' : '#ef4444'} stroke={INK} strokeWidth={2} />
            <rect x={-56} y={-8} width={112} height={32} rx={11} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-20} y={-8} width={44} height={32} fill="#ffffff" stroke={INK} strokeWidth={2.4} />
            <polygon points="2,-3 4.5,3 11,3.5 6,7.5 7.5,14 2,10.5 -3.5,14 -2,7.5 -7,3.5 -0.5,3" fill="#facc15" stroke={INK} strokeWidth={1.6} />
            <circle cx={-32} cy={24} r={13} fill="#1e293b" stroke={INK} strokeWidth={2.6} />
            <circle cx={32} cy={24} r={13} fill="#1e293b" stroke={INK} strokeWidth={2.6} />
            <circle cx={-32} cy={24} r={5} fill="#cbd5e1" />
            <circle cx={32} cy={24} r={5} fill="#cbd5e1" />
          </g>
        );

      case 'jeep':
        return (
          <g>
            <Shadow rx={58} ry={9} cy={32} />
            {/* Spare tire on back */}
            <circle cx={-56} cy={0} r={12} fill="#1e293b" stroke={INK} strokeWidth={2.6} />
            {/* Boxy adventure body */}
            <rect x={-48} y={-34} width={66} height={32} rx={6} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-40} y={-27} width={22} height={19} rx={3} fill="#bae6fd" stroke={INK} strokeWidth={2.2} />
            <rect x={-12} y={-27} width={24} height={19} rx={3} fill="#bae6fd" stroke={INK} strokeWidth={2.2} />
            <rect x={-52} y={-6} width={104} height={30} rx={9} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-42} y={2} width={84} height={7} rx={3} fill={secondary} opacity={0.85} />
            <circle cx={-30} cy={26} r={15} fill="#0f172a" stroke={INK} strokeWidth={2.8} />
            <circle cx={32} cy={26} r={15} fill="#0f172a" stroke={INK} strokeWidth={2.8} />
            <circle cx={-30} cy={26} r={6} fill="#e2e8f0" />
            <circle cx={32} cy={26} r={6} fill="#e2e8f0" />
            {isVar && <rect x={-36} y={-42} width={44} height={9} rx={3} fill="#f59e0b" stroke={INK} strokeWidth={2.2} />}
          </g>
        );

      case 'trafficLight':
        return (
          <g>
            <Shadow rx={18} ry={6} cy={62} />
            <rect x={-5} y={18} width={10} height={44} rx={3} fill="#475569" stroke={INK} strokeWidth={2.6} />
            <rect x={-18} y={-50} width={36} height={72} rx={12} fill="#1e293b" stroke={INK} strokeWidth={3.2} />
            <circle cx={0} cy={-32} r={9} fill={isVar ? '#475569' : '#ef4444'} stroke={INK} strokeWidth={2} />
            <circle cx={0} cy={-14} r={9} fill={isVar ? '#facc15' : '#475569'} stroke={INK} strokeWidth={2} />
            <circle cx={0} cy={4} r={9} fill={mainCol} stroke={INK} strokeWidth={2} />
          </g>
        );

      case 'racingFlag':
        return (
          <g>
            <Shadow rx={18} ry={6} cy={52} />
            <rect x={-26} y={-46} width={7} height={98} rx={3} fill="#94a3b8" stroke={INK} strokeWidth={2.6} />
            <g transform="translate(-19, -42)">
              <rect x={0} y={0} width={54} height={36} rx={3} fill="#ffffff" stroke={INK} strokeWidth={3} />
              {[0, 1, 2].map((r) =>
                [0, 1, 2, 3].map((c) =>
                  (r + c) % 2 === 0 ? (
                    <rect key={`${r}-${c}`} x={c * 13.5} y={r * 12} width={13.5} height={12} fill={isVar ? mainCol : '#0f172a'} />
                  ) : null,
                ),
              )}
            </g>
          </g>
        );

      case 'trophy':
        return (
          <g>
            <Shadow rx={24} ry={6} cy={38} />
            <path d="M-22 -24 C-38 -24 -38 2 -18 2" fill="none" stroke={mainCol} strokeWidth={7} strokeLinecap="round" />
            <path d="M22 -24 C38 -24 38 2 18 2" fill="none" stroke={mainCol} strokeWidth={7} strokeLinecap="round" />
            <path d="M-22 -28 L22 -28 L16 8 C14 20 -14 20 -16 8 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <rect x={-6} y={14} width={12} height={14} fill={mainCol} stroke={INK} strokeWidth={2.6} />
            <rect x={-20} y={26} width={40} height={12} rx={4} fill="#78350f" stroke={INK} strokeWidth={2.8} />
            {isVar && (
              <polygon points="0,-19 3,-11 11,-11 5,-6 7,2 0,-3 -7,2 -5,-6 -11,-11 -3,-11" fill="#ffffff" />
            )}
          </g>
        );

      // ===== BIRDS & SKY PROPS =====
      case 'parrot':
        return (
          <g>
            <Shadow rx={24} ry={6} cy={46} />
            {/* Perch branch */}
            <rect x={-34} y={24} width={68} height={9} rx={4.5} fill="#92400e" stroke={INK} strokeWidth={2.6} />
            {/* Tail */}
            <path d="M-12 20 L-24 54 L-8 48 L-2 24 Z" fill={secondary} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
            {/* Body */}
            <ellipse cx={0} cy={4} rx={21} ry={28} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            {/* Wing */}
            <ellipse cx={-6} cy={8} rx={12} ry={19} fill={isVar ? '#facc15' : secondary} stroke={INK} strokeWidth={2.8} transform="rotate(14 -6 8)" />
            {/* Head */}
            <circle cx={4} cy={-24} r={17} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            {/* Beak */}
            <path d="M18 -26 Q34 -24 26 -10 Q20 -16 17 -18 Z" fill="#f59e0b" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
            <circle cx={10} cy={-26} r={6} fill="#ffffff" stroke={INK} strokeWidth={2} />
            <circle cx={11} cy={-26} r={2.8} fill={INK} />
            {isVar && <path d="M-2 -38 L2 -52 L10 -40" fill="#f43f5e" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />}
          </g>
        );

      case 'owl':
        return (
          <g>
            <Shadow rx={28} ry={7} cy={40} />
            <rect x={-34} y={32} width={68} height={9} rx={4.5} fill="#78350f" stroke={INK} strokeWidth={2.6} />
            {/* Ear tufts */}
            <polygon points="-24,-24 -28,-44 -10,-32" fill={mainCol} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <polygon points="24,-24 28,-44 10,-32" fill={mainCol} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            {/* Body */}
            <ellipse cx={0} cy={2} rx={28} ry={34} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            {/* Belly */}
            <ellipse cx={0} cy={12} rx={17} ry={20} fill="#fef3c7" stroke={INK} strokeWidth={2.2} />
            <path d="M-8 10 Q-4 15 0 10 M0 10 Q4 15 8 10 M-5 20 Q0 25 5 20" stroke={mainCol} strokeWidth={2.4} fill="none" strokeLinecap="round" />
            {/* Big eyes */}
            <circle cx={-10} cy={-12} r={10} fill="#fef9c3" stroke={INK} strokeWidth={2.8} />
            <circle cx={10} cy={-12} r={10} fill="#fef9c3" stroke={INK} strokeWidth={2.8} />
            {isVar ? (
              <>
                <path d="M-15 -12 Q-10 -18 -5 -12" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
                <path d="M5 -12 Q10 -18 15 -12" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx={-10} cy={-12} r={4.5} fill={INK} />
                <circle cx={10} cy={-12} r={4.5} fill={INK} />
              </>
            )}
            <polygon points="-5,-3 5,-3 0,6" fill="#f97316" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          </g>
        );

      case 'flamingo':
        return (
          <g>
            <Shadow rx={22} ry={6} cy={52} />
            {/* Long legs */}
            <line x1={-4} y1={14} x2={-6} y2={50} stroke="#fb7185" strokeWidth={5} strokeLinecap="round" />
            <path d="M4 14 L14 32 L0 38" stroke="#fb7185" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {/* Body */}
            <ellipse cx={-2} cy={4} rx={26} ry={18} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={-8} cy={4} rx={16} ry={10} fill={secondary} opacity={0.55} />
            {/* Graceful S-neck */}
            <path d="M18 0 C32 -12 8 -34 22 -46" stroke={mainCol} strokeWidth={11} fill="none" strokeLinecap="round" />
            <path d="M18 0 C32 -12 8 -34 22 -46" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />
            <circle cx={24} cy={-46} r={10} fill={mainCol} stroke={INK} strokeWidth={2.8} />
            <path d="M32 -48 Q44 -46 38 -36 Q32 -40 31 -43 Z" fill="#1e293b" stroke={INK} strokeWidth={2} />
            <circle cx={26} cy={-48} r={2.2} fill={INK} />
            {isVar && <circle cx={19} cy={-54} r={5.5} fill="#facc15" stroke={INK} strokeWidth={2} />}
          </g>
        );

      case 'peacock':
        return (
          <g>
            <Shadow rx={36} ry={7} cy={40} />
            {/* Fan tail feathers */}
            {[-64, -38, -12, 12, 38, 64].map((deg, idx) => (
              <g key={deg} transform={`rotate(${deg} 0 18)`}>
                <ellipse cx={0} cy={-32} rx={11} ry={28} fill={idx % 2 === 0 ? '#14b8a6' : '#0284c7'} stroke={INK} strokeWidth={2.4} />
                <circle cx={0} cy={-44} r={6} fill={isVar ? '#f43f5e' : '#facc15'} stroke={INK} strokeWidth={1.8} />
                <circle cx={0} cy={-44} r={2.8} fill="#1e3a8a" />
              </g>
            ))}
            {/* Body */}
            <ellipse cx={0} cy={14} rx={18} ry={22} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={0} cy={-16} r={13} fill={mainCol} stroke={INK} strokeWidth={3} />
            <polygon points="8,-18 22,-13 8,-10" fill="#f59e0b" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
            <circle cx={4} cy={-19} r={2.6} fill="#fff" />
            <circle cx={5} cy={-19} r={1.4} fill={INK} />
          </g>
        );

      case 'toucan':
        return (
          <g>
            <Shadow rx={28} ry={7} cy={38} />
            <rect x={-32} y={28} width={64} height={9} rx={4.5} fill="#78350f" stroke={INK} strokeWidth={2.6} />
            <ellipse cx={-6} cy={4} rx={22} ry={26} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={4} cy={0} rx={12} ry={16} fill="#facc15" />
            <circle cx={4} cy={-16} r={15} fill={mainCol} stroke={INK} strokeWidth={3} />
            {/* Oversized colorful beak */}
            <path d="M16 -24 C46 -26 54 -14 50 -2 L16 -8 Z" fill={isVar ? '#06b6d4' : '#f97316'} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d="M38 -23 C48 -20 53 -12 50 -2 L38 -5 Z" fill="#ef4444" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
            <circle cx={9} cy={-18} r={5} fill="#ffffff" stroke={INK} strokeWidth={2} />
            <circle cx={10} cy={-18} r={2.4} fill={INK} />
          </g>
        );

      case 'nest':
        return (
          <g>
            <Shadow rx={36} ry={7} cy={28} />
            {/* Eggs */}
            <ellipse cx={-12} cy={-8} rx={10} ry={13} fill={isVar ? '#fbcfe8' : '#bae6fd'} stroke={INK} strokeWidth={2.6} transform="rotate(-12 -12 -8)" />
            <ellipse cx={10} cy={-9} rx={10} ry={13} fill={isVar ? '#fde68a' : '#a7f3d0'} stroke={INK} strokeWidth={2.6} transform="rotate(10 10 -9)" />
            {!isVar && <ellipse cx={0} cy={-12} rx={9.5} ry={12.5} fill="#fef3c7" stroke={INK} strokeWidth={2.6} />}
            {/* Woven bowl */}
            <path d="M-36 0 C-36 30 36 30 36 0 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <ellipse cx={0} cy={0} rx={36} ry={10} fill="#78350f" stroke={INK} strokeWidth={3} />
            <path d="M-24 12 L22 6 M-18 20 L24 16" stroke="#451a03" strokeWidth={2.4} strokeLinecap="round" opacity={0.6} />
          </g>
        );

      // ===== HOMES & COTTAGES PROPS =====
      case 'cottage':
        return (
          <g>
            <Shadow rx={62} ry={10} cy={46} />
            {/* Chimney */}
            <rect x={22} y={-50} width={18} height={36} rx={3} fill="#b45309" stroke={INK} strokeWidth={3} />
            {!isVar && <circle cx={34} cy={-62} r={8} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={2} />}
            {/* House walls */}
            <rect x={-52} y={-12} width={104} height={58} rx={6} fill="#fffbeb" stroke={INK} strokeWidth={3.4} />
            {/* Sloped roof */}
            <polygon points="-64,-8 0,-56 64,-8" fill={mainCol} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
            {/* Door */}
            <path d="M-12 46 L-12 18 A12 12 0 0 1 12 18 L12 46 Z" fill={secondary} stroke={INK} strokeWidth={3} />
            <circle cx={6} cy={32} r={2.8} fill="#facc15" />
            {/* Windows */}
            <rect x={-42} y={6} width={22} height={22} rx={4} fill={isVar ? '#fde047' : '#bae6fd'} stroke={INK} strokeWidth={2.8} />
            <rect x={20} y={6} width={22} height={22} rx={4} fill={isVar ? '#fde047' : '#bae6fd'} stroke={INK} strokeWidth={2.8} />
            <line x1={-31} y1={6} x2={-31} y2={28} stroke={INK} strokeWidth={2.2} />
            <line x1={31} y1={6} x2={31} y2={28} stroke={INK} strokeWidth={2.2} />
          </g>
        );

      case 'castle':
        return (
          <g>
            <Shadow rx={66} ry={10} cy={48} />
            {/* Towers */}
            <rect x={-58} y={-34} width={28} height={82} rx={4} fill="#e2e8f0" stroke={INK} strokeWidth={3.2} />
            <rect x={30} y={-34} width={28} height={82} rx={4} fill="#e2e8f0" stroke={INK} strokeWidth={3.2} />
            {/* Center keep */}
            <rect x={-32} y={-14} width={64} height={62} fill="#f8fafc" stroke={INK} strokeWidth={3.2} />
            {/* Tower roofs */}
            <polygon points="-66,-32 -44,-68 -22,-32" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <polygon points="22,-32 44,-68 66,-32" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            {/* Gate */}
            <path d="M-16 48 L-16 20 A16 16 0 0 1 16 20 L16 48 Z" fill="#78350f" stroke={INK} strokeWidth={3} />
            {/* Flags */}
            <line x1={-44} y1={-68} x2={-44} y2={-86} stroke={INK} strokeWidth={2.8} />
            <polygon points="-44,-86 -26,-80 -44,-74" fill={isVar ? '#22c55e' : secondary} stroke={INK} strokeWidth={2} />
            <line x1={44} y1={-68} x2={44} y2={-86} stroke={INK} strokeWidth={2.8} />
            <polygon points="44,-86 62,-80 44,-74" fill={isVar ? '#22c55e' : secondary} stroke={INK} strokeWidth={2} />
          </g>
        );

      case 'treehouse':
        return (
          <g>
            <Shadow rx={48} ry={9} cy={58} />
            <rect x={-14} y={6} width={28} height={52} rx={4} fill="#92400e" stroke={INK} strokeWidth={3.2} />
            {/* Rope ladder */}
            <line x1={-6} y1={16} x2={-6} y2={54} stroke="#eab308" strokeWidth={2.5} />
            <line x1={6} y1={16} x2={6} y2={54} stroke="#eab308" strokeWidth={2.5} />
            <line x1={-6} y1={26} x2={6} y2={26} stroke="#eab308" strokeWidth={2.5} />
            <line x1={-6} y1={38} x2={6} y2={38} stroke="#eab308" strokeWidth={2.5} />
            {/* Foliage behind */}
            <circle cx={-32} cy={-26} r={24} fill="#22c55e" stroke={INK} strokeWidth={3} />
            <circle cx={32} cy={-26} r={24} fill="#16a34a" stroke={INK} strokeWidth={3} />
            {/* Wooden cabin */}
            <rect x={-30} y={-34} width={60} height={42} rx={5} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <polygon points="-38,-32 0,-58 38,-32" fill={secondary} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <circle cx={0} cy={-14} r={isVar ? 11 : 9} fill={isVar ? '#fde047' : '#bae6fd'} stroke={INK} strokeWidth={2.8} />
          </g>
        );

      case 'windmill':
        return (
          <g>
            <Shadow rx={42} ry={8} cy={52} />
            <polygon points="-28,50 -16,-24 16,-24 28,50" fill="#fef3c7" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <path d="M-20 -24 C-20 -44 20 -44 20 -24 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-8} y={24} width={16} height={26} rx={3} fill="#78350f" stroke={INK} strokeWidth={2.6} />
            <g transform={`translate(0, -18) rotate(${isVar ? 45 : 18})`}>
              {[0, 90, 180, 270].map((deg) => (
                <g key={deg} transform={`rotate(${deg})`}>
                  <rect x={-4} y={-48} width={8} height={48} rx={2} fill="#92400e" stroke={INK} strokeWidth={2.4} />
                  <rect x={4} y={-44} width={13} height={30} rx={2} fill={secondary} stroke={INK} strokeWidth={2.2} opacity={0.9} />
                </g>
              ))}
              <circle cx={0} cy={0} r={8} fill="#78350f" stroke={INK} strokeWidth={2.6} />
            </g>
          </g>
        );

      case 'mailbox':
        return (
          <g>
            <Shadow rx={22} ry={6} cy={46} />
            <rect x={-6} y={4} width={12} height={42} rx={3} fill="#92400e" stroke={INK} strokeWidth={2.8} />
            <path d="M-26 6 L-26 -14 A20 20 0 0 1 14 -14 L14 6 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-26} y={-14} width={52} height={20} rx={8} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <path d="M22 -14 L22 6" stroke={INK} strokeWidth={3} />
            {/* Red mail flag */}
            <rect x={2} y={isVar ? -12 : -32} width={5} height={22} fill="#ef4444" stroke={INK} strokeWidth={2} />
            <rect x={2} y={isVar ? -12 : -32} width={16} height={9} rx={2} fill="#ef4444" stroke={INK} strokeWidth={2} />
          </g>
        );

      case 'tent':
        return (
          <g>
            <Shadow rx={52} ry={8} cy={36} />
            <polygon points="-50,36 0,-36 50,36" fill={mainCol} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
            <polygon points="-16,36 0,-4 16,36" fill="#1e293b" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M-30 8 L-10 8 M10 8 L30 8" stroke={secondary} strokeWidth={6} strokeLinecap="round" />
            {isVar && (
              <polygon points="0,-36 0,-56 22,-46" fill="#ef4444" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
            )}
          </g>
        );

      // ===== DRAGONS & FANTASY PROPS =====
      case 'dragon':
        return (
          <g>
            <Shadow rx={48} ry={9} cy={46} />
            {/* Wing */}
            <path d="M-10 -2 L-54 -44 L-38 -8 L-58 4 L-20 12 Z" fill={secondary} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            {/* Tail */}
            <path d="M-24 28 Q-58 32 -60 10" stroke={mainCol} strokeWidth={13} fill="none" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx={-2} cy={14} rx={30} ry={28} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            {/* Belly scales */}
            <ellipse cx={6} cy={18} rx={16} ry={18} fill="#fef08a" stroke={INK} strokeWidth={2.2} />
            {/* Head */}
            <ellipse cx={22} cy={-24} rx={24} ry={18} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            {/* Horns */}
            <polygon points="8,-38 2,-56 16,-40" fill="#fde68a" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
            <polygon points="22,-38 24,-54 32,-38" fill="#fde68a" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
            {/* Cute eye */}
            <circle cx={26} cy={-26} r={5} fill="#ffffff" stroke={INK} strokeWidth={2} />
            <circle cx={27} cy={-26} r={2.6} fill={INK} />
            {/* Smile / fire breath */}
            <path d="M22 -14 Q36 -10 42 -16" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
            {isVar && (
              <path d="M44 -18 Q62 -30 70 -16 Q60 -6 44 -14 Z" fill="#f97316" stroke="#ef4444" strokeWidth={2.2} strokeLinejoin="round" />
            )}
          </g>
        );

      case 'babyDragon':
        return (
          <g>
            <Shadow rx={32} ry={7} cy={38} />
            <path d="M-12 2 L-38 -20 L-22 10 Z" fill={secondary} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <ellipse cx={0} cy={14} rx={24} ry={22} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <ellipse cx={4} cy={18} rx={12} ry={13} fill="#fef9c3" />
            <circle cx={8} cy={-16} r={20} fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <polygon points="-2,-32 -8,-46 6,-34" fill="#facc15" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
            <circle cx={14} cy={-18} r={4.5} fill={INK} />
            <circle cx={15} cy={-19.5} r={1.6} fill="#fff" />
            {/* Cracked eggshell bottom when variant */}
            {isVar && (
              <polygon points="-26,18 -14,12 -4,22 8,12 18,22 26,18 22,38 -22,38" fill="#fef3c7" stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            )}
          </g>
        );

      case 'dragonEgg':
        return (
          <g>
            <Shadow rx={24} ry={6} cy={34} />
            <path d="M0 -34 C22 -34 28 -2 24 18 C20 34 -20 34 -24 18 C-28 -2 -22 -34 0 -34 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <circle cx={-9} cy={-8} r={6} fill={secondary} />
            <circle cx={10} cy={8} r={7} fill={secondary} />
            {isVar && (
              <path d="M-16 -2 L-6 -8 L2 2 L10 -8 L18 -2" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
            )}
          </g>
        );

      case 'treasureChest':
        return (
          <g>
            <Shadow rx={42} ry={8} cy={32} />
            <rect x={-36} y={-8} width={72} height={38} rx={6} fill="#92400e" stroke={INK} strokeWidth={3.2} />
            <path d="M-36 -8 C-36 -30 36 -30 36 -8 Z" fill={mainCol} stroke={INK} strokeWidth={3.2} />
            <rect x={-26} y={-24} width={9} height={54} fill="#facc15" stroke={INK} strokeWidth={2.2} />
            <rect x={17} y={-24} width={9} height={54} fill="#facc15" stroke={INK} strokeWidth={2.2} />
            <rect x={-10} y={-10} width={20} height={18} rx={4} fill="#facc15" stroke={INK} strokeWidth={2.6} />
            <circle cx={0} cy={-1} r={3.5} fill={INK} />
            {isVar && (
              <>
                <circle cx={-12} cy={-30} r={6} fill="#fde047" stroke={INK} strokeWidth={2} />
                <circle cx={4} cy={-33} r={6} fill="#38bdf8" stroke={INK} strokeWidth={2} />
                <circle cx={16} cy={-28} r={6} fill="#ec4899" stroke={INK} strokeWidth={2} />
              </>
            )}
          </g>
        );

      case 'crown':
        return (
          <g>
            <Shadow rx={32} ry={6} cy={26} />
            <polygon points="-32,20 -36,-18 -14,0 0,-26 14,0 36,-18 32,20" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <rect x={-32} y={10} width={64} height={12} rx={4} fill={mainCol} stroke={INK} strokeWidth={3} />
            <circle cx={-16} cy={16} r={4.5} fill={isVar ? '#22c55e' : '#ef4444'} stroke={INK} strokeWidth={1.6} />
            <circle cx={0} cy={16} r={5} fill="#38bdf8" stroke={INK} strokeWidth={1.6} />
            <circle cx={16} cy={16} r={4.5} fill={isVar ? '#a855f7' : '#ef4444'} stroke={INK} strokeWidth={1.6} />
          </g>
        );

      case 'shield':
        return (
          <g>
            <Shadow rx={26} ry={6} cy={38} />
            <path d="M0 -34 L30 -24 L26 8 C20 24 0 36 0 36 C0 36 -20 24 -26 8 L-30 -24 Z" fill={mainCol} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
            <path d="M0 -24 L20 -17 L17 6 C13 18 0 26 0 26 C0 26 -13 18 -17 6 L-20 -17 Z" fill={secondary} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
            {isVar ? (
              <polygon points="0,-10 3,-2 11,-2 5,3 7,11 0,6 -7,11 -5,3 -11,-2 -3,-2" fill="#facc15" stroke={INK} strokeWidth={1.8} />
            ) : (
              <path d="M0 -18 L0 20 M-14 0 L14 0" stroke="#facc15" strokeWidth={5.5} strokeLinecap="round" />
            )}
          </g>
        );

      case 'magicCrystal':
        return (
          <g>
            <Shadow rx={28} ry={7} cy={34} />
            <polygon points="-24,30 -16,-6 -4,-18 2,30" fill={secondary} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <polygon points="4,30 14,-8 26,4 22,30" fill={secondary} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" />
            <polygon points="-14,32 -12,-22 0,-42 12,-22 14,32" fill={mainCol} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
            <polygon points="-4,-30 0,-42 8,-20 -2,-10" fill="#ffffff" opacity={0.45} />
            {isVar && <circle cx={0} cy={-50} r={7} fill="#fde047" stroke={INK} strokeWidth={2} />}
          </g>
        );

      default:
        return (
          <g>
            <circle cx={0} cy={0} r={22} fill={mainCol} stroke={INK} strokeWidth={3} />
          </g>
        );
    }
  };

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipDir * finalScale}, ${finalScale})`}>
      {drawBody()}
      {showExtra && (
        <g transform={`scale(${flipDir}, 1)`}>
          <ExtraBadge kind={kind} variantIdx={seedOffset} />
        </g>
      )}
    </g>
  );
};
