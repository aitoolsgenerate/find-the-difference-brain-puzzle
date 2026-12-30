import React, {useMemo} from 'react';
import {createRng, pick, shuffle} from './prng';
import {FLIPPABLE_PROPS, INK, PropKind, SceneProp} from './sceneProps';
import {DiffType, DifferenceSpot, LevelConfig, PictureCategory} from './types';

export const SCENE_WIDTH = 1000;
export const SCENE_HEIGHT = 700;

interface SceneSlot {
  x: number;
  y: number;
  scale: number;
  layer: number; // 0 = sky/wall, 1 = midground, 2 = foreground
  pool: PropKind[];
  label?: string;
}

interface PlacedItem {
  id: string;
  kind: PropKind;
  x: number;
  y: number;
  scale: number;
  layer: number;
  color: string;
  altColor: string;
  secondary: string;
  facing: 1 | -1;
  diffType: DiffType | null;
  seedOffset: number;
}

export interface BuiltSceneData {
  items: PlacedItem[];
  differences: DifferenceSpot[];
  palette: ScenePalette;
}

interface ScenePalette {
  skyTop: string;
  skyBottom: string;
  accentBg: string;
  groundTop: string;
  groundBottom: string;
  trim: string;
  propColors: string[];
}

const PALETTES: ScenePalette[] = [
  {
    skyTop: '#BAE6FD',
    skyBottom: '#EFF6FF',
    accentBg: '#FEF3C7',
    groundTop: '#86EFAC',
    groundBottom: '#4ADE80',
    trim: '#F59E0B',
    propColors: ['#EF4444', '#3B82F6', '#F59E0B', '#10B981', '#EC4899', '#8B5CF6', '#14B8A6', '#F97316'],
  },
  {
    skyTop: '#FDE68A',
    skyBottom: '#FFFBEB',
    accentBg: '#FFE4E6',
    groundTop: '#A7F3D0',
    groundBottom: '#34D399',
    trim: '#FB7185',
    propColors: ['#E11D48', '#0284C7', '#D97706', '#059669', '#7C3AED', '#EA580C', '#0891B2', '#DB2777'],
  },
  {
    skyTop: '#C7D2FE',
    skyBottom: '#EEF2FF',
    accentBg: '#DBEAFE',
    groundTop: '#BEF264',
    groundBottom: '#84CC16',
    trim: '#6366F1',
    propColors: ['#F43F5E', '#2563EB', '#FACC15', '#16A34A', '#A855F7', '#FB923C', '#06B6D4', '#F472B6'],
  },
  {
    skyTop: '#FECDD3',
    skyBottom: '#FFF1F2',
    accentBg: '#FEF9C3',
    groundTop: '#99F6E4',
    groundBottom: '#2DD4BF',
    trim: '#F43F5E',
    propColors: ['#DC2626', '#4F46E5', '#EAB308', '#15803D', '#9333EA', '#EA580C', '#0EA5E9', '#EC4899'],
  },
  {
    skyTop: '#A5F3FC',
    skyBottom: '#ECFEFF',
    accentBg: '#E0F2FE',
    groundTop: '#FDE68A',
    groundBottom: '#FCD34D',
    trim: '#0284C7',
    propColors: ['#EF4444', '#1D4ED8', '#F97316', '#10B981', '#C026D3', '#F59E0B', '#0D9488', '#FB7185'],
  },
  {
    skyTop: '#DDD6FE',
    skyBottom: '#F5F3FF',
    accentBg: '#FCE7F3',
    groundTop: '#BBF7D0',
    groundBottom: '#4ADE80',
    trim: '#8B5CF6',
    propColors: ['#E11D48', '#2563EB', '#F59E0B', '#059669', '#DB2777', '#6366F1', '#0891B2', '#F97316'],
  },
  {
    skyTop: '#FEF08A',
    skyBottom: '#F0FDF4',
    accentBg: '#E0E7FF',
    groundTop: '#86EFAC',
    groundBottom: '#22C55E',
    trim: '#16A34A',
    propColors: ['#F43F5E', '#0284C7', '#EA580C', '#14B8A6', '#8B5CF6', '#EF4444', '#3B82F6', '#D97706'],
  },
  {
    skyTop: '#FED7AA',
    skyBottom: '#FFF7ED',
    accentBg: '#DBEAFE',
    groundTop: '#D9F99D',
    groundBottom: '#84CC16',
    trim: '#EA580C',
    propColors: ['#DC2626', '#2563EB', '#16A34A', '#9333EA', '#0891B2', '#F43F5E', '#CA8A04', '#EC4899'],
  },
];

// Complementary high-contrast color swap so 'color' differences are always crisp & fair
const HIGH_CONTRAST_ALT: Record<string, string> = {
  '#EF4444': '#0EA5E9',
  '#E11D48': '#14B8A6',
  '#F43F5E': '#22C55E',
  '#DC2626': '#3B82F6',
  '#3B82F6': '#F97316',
  '#2563EB': '#FACC15',
  '#1D4ED8': '#F43F5E',
  '#0284C7': '#F59E0B',
  '#0EA5E9': '#EC4899',
  '#F59E0B': '#8B5CF6',
  '#D97706': '#06B6D4',
  '#FACC15': '#9333EA',
  '#EAB308': '#2563EB',
  '#CA8A04': '#EC4899',
  '#10B981': '#EC4899',
  '#059669': '#F97316',
  '#16A34A': '#EF4444',
  '#15803D': '#F43F5E',
  '#22C55E': '#8B5CF6',
  '#EC4899': '#14B8A6',
  '#DB2777': '#22C55E',
  '#F472B6': '#0EA5E9',
  '#8B5CF6': '#F59E0B',
  '#7C3AED': '#84CC16',
  '#A855F7': '#F97316',
  '#9333EA': '#FACC15',
  '#C026D3': '#22C55E',
  '#6366F1': '#F59E0B',
  '#4F46E5': '#F97316',
  '#14B8A6': '#EF4444',
  '#0D9488': '#FACC15',
  '#0891B2': '#F43F5E',
  '#06B6D4': '#EF4444',
  '#F97316': '#2563EB',
  '#FB923C': '#7C3AED',
  '#EA580C': '#0EA5E9',
  '#FB7185': '#16A34A',
};

const FRIENDLY_NAMES: Partial<Record<PropKind, string>> = {
  sofa: 'Sofa',
  armchair: 'Armchair',
  floorLamp: 'Floor Lamp',
  nightLamp: 'Bedside Lamp',
  wallClock: 'Wall Clock',
  framedArt: 'Picture Frame',
  bookshelf: 'Bookshelf',
  plantPot: 'Potted Plant',
  cat: 'Cat',
  dog: 'Dog',
  bunny: 'Bunny',
  duck: 'Duck',
  fox: 'Fox',
  penguin: 'Penguin',
  panda: 'Panda',
  frog: 'Frog',
  dino: 'Dinosaur',
  robot: 'Robot',
  monster: 'Monster',
  mug: 'Coffee Mug',
  teapot: 'Teapot',
  cake: 'Cake',
  cupcake: 'Cupcake',
  apple: 'Apple',
  watermelon: 'Watermelon',
  pineapple: 'Pineapple',
  iceCream: 'Ice Cream',
  pizzaSlice: 'Pizza Slice',
  teddyBear: 'Teddy Bear',
  blocks: 'Toy Blocks',
  toyTrain: 'Toy Train',
  beachBall: 'Beach Ball',
  balloon: 'Balloon',
  rocket: 'Toy Rocket',
  giftBox: 'Gift Box',
  flower: 'Flower',
  sunflower: 'Sunflower',
  mushroom: 'Mushroom',
  birdhouse: 'Birdhouse',
  wateringCan: 'Watering Can',
  tree: 'Tree',
  pineTree: 'Pine Tree',
  palmTree: 'Palm Tree',
  umbrella: 'Beach Umbrella',
  sandcastle: 'Sandcastle',
  sailboat: 'Sailboat',
  crab: 'Crab',
  surfboard: 'Surfboard',
  car: 'Car',
  scooter: 'Scooter',
  bus: 'Bus',
  hotAirBalloon: 'Hot Air Balloon',
  streetLamp: 'Street Lamp',
  shoppingBag: 'Shopping Bag',
  bird: 'Bird',
  butterfly: 'Butterfly',
  cloud: 'Cloud',
  sun: 'Sun',
  bed: 'Bed',
  hat: 'Hat',
  guitar: 'Guitar',
  raceCar: 'Race Car',
  policeCar: 'Police Car',
  jeep: 'Adventure Jeep',
  trafficLight: 'Traffic Light',
  racingFlag: 'Racing Flag',
  trophy: 'Gold Trophy',
  parrot: 'Parrot',
  owl: 'Owl',
  flamingo: 'Flamingo',
  peacock: 'Peacock',
  toucan: 'Toucan',
  nest: 'Bird Nest',
  cottage: 'Cottage',
  castle: 'Castle',
  treehouse: 'Treehouse',
  windmill: 'Windmill',
  mailbox: 'Mailbox',
  tent: 'Camp Tent',
  dragon: 'Dragon',
  babyDragon: 'Baby Dragon',
  dragonEgg: 'Dragon Egg',
  treasureChest: 'Treasure Chest',
  crown: 'Royal Crown',
  shield: 'Knight Shield',
  magicCrystal: 'Magic Crystal',
};

// Category-tailored slot templates ensuring coherent, natural, grounded scenes
function getCategorySlots(category: PictureCategory): SceneSlot[] {
  switch (category) {
    case 'living-rooms':
      return [
        {x: 155, y: 175, scale: 1.05, layer: 0, pool: ['framedArt', 'wallClock']},
        {x: 845, y: 168, scale: 1.05, layer: 0, pool: ['wallClock', 'framedArt']},
        {x: 140, y: 392, scale: 1.15, layer: 1, pool: ['bookshelf', 'plantPot']},
        {x: 865, y: 360, scale: 1.15, layer: 1, pool: ['floorLamp', 'plantPot']},
        {x: 500, y: 405, scale: 1.35, layer: 1, pool: ['sofa']},
        {x: 280, y: 458, scale: 1.0, layer: 1, pool: ['armchair', 'plantPot']},
        {x: 725, y: 495, scale: 0.96, layer: 2, pool: ['cat', 'dog', 'teddyBear']},
        {x: 420, y: 565, scale: 0.88, layer: 2, pool: ['mug', 'teapot', 'cake']},
        {x: 580, y: 568, scale: 0.86, layer: 2, pool: ['apple', 'giftBox', 'cupcake']},
        {x: 180, y: 575, scale: 0.95, layer: 2, pool: ['beachBall', 'blocks', 'shoppingBag']},
        {x: 860, y: 565, scale: 0.92, layer: 2, pool: ['giftBox', 'plantPot', 'bunny']},
        {x: 375, y: 195, scale: 0.9, layer: 0, pool: ['balloon', 'framedArt']},
      ];

    case 'bedrooms':
      return [
        {x: 185, y: 175, scale: 1.05, layer: 0, pool: ['wallClock', 'framedArt']},
        {x: 820, y: 175, scale: 1.05, layer: 0, pool: ['framedArt', 'balloon']},
        {x: 505, y: 405, scale: 1.32, layer: 1, pool: ['bed']},
        {x: 215, y: 410, scale: 1.05, layer: 1, pool: ['nightLamp', 'bookshelf']},
        {x: 795, y: 418, scale: 1.05, layer: 1, pool: ['floorLamp', 'nightLamp']},
        {x: 345, y: 550, scale: 0.95, layer: 2, pool: ['teddyBear', 'cat', 'bunny']},
        {x: 685, y: 558, scale: 0.92, layer: 2, pool: ['blocks', 'giftBox', 'dog']},
        {x: 130, y: 560, scale: 0.95, layer: 2, pool: ['plantPot', 'shoppingBag', 'toyTrain']},
        {x: 865, y: 562, scale: 0.9, layer: 2, pool: ['guitar', 'rocket', 'hat']},
        {x: 510, y: 565, scale: 0.85, layer: 2, pool: ['mug', 'cupcake', 'beachBall']},
        {x: 660, y: 195, scale: 0.85, layer: 0, pool: ['balloon', 'bird']},
      ];

    case 'kitchens':
      return [
        {x: 165, y: 170, scale: 1.0, layer: 0, pool: ['wallClock', 'framedArt']},
        {x: 845, y: 172, scale: 1.0, layer: 0, pool: ['framedArt', 'wallClock']},
        {x: 165, y: 372, scale: 0.96, layer: 1, pool: ['teapot', 'plantPot']},
        {x: 335, y: 378, scale: 0.95, layer: 1, pool: ['cake', 'cupcake']},
        {x: 505, y: 376, scale: 0.98, layer: 1, pool: ['apple', 'pineapple', 'watermelon']},
        {x: 680, y: 380, scale: 0.94, layer: 1, pool: ['mug', 'teapot']},
        {x: 845, y: 374, scale: 0.96, layer: 1, pool: ['cupcake', 'iceCream']},
        {x: 215, y: 555, scale: 1.0, layer: 2, pool: ['cat', 'dog', 'shoppingBag']},
        {x: 425, y: 560, scale: 0.92, layer: 2, pool: ['watermelon', 'pizzaSlice', 'apple']},
        {x: 635, y: 558, scale: 0.95, layer: 2, pool: ['giftBox', 'flower', 'plantPot']},
        {x: 830, y: 555, scale: 0.98, layer: 2, pool: ['bunny', 'teddyBear', 'wateringCan']},
      ];

    case 'gardens':
      return [
        {x: 160, y: 130, scale: 1.05, layer: 0, pool: ['sun', 'cloud']},
        {x: 465, y: 118, scale: 0.98, layer: 0, pool: ['cloud', 'hotAirBalloon']},
        {x: 790, y: 132, scale: 0.92, layer: 0, pool: ['bird', 'butterfly']},
        {x: 135, y: 320, scale: 1.18, layer: 1, pool: ['tree', 'sunflower']},
        {x: 865, y: 325, scale: 1.18, layer: 1, pool: ['tree', 'birdhouse']},
        {x: 345, y: 360, scale: 0.98, layer: 1, pool: ['sunflower', 'birdhouse']},
        {x: 655, y: 368, scale: 0.96, layer: 1, pool: ['flower', 'sunflower']},
        {x: 500, y: 455, scale: 0.94, layer: 2, pool: ['wateringCan', 'bunny', 'frog']},
        {x: 205, y: 540, scale: 1.0, layer: 2, pool: ['flower', 'mushroom']},
        {x: 365, y: 560, scale: 0.92, layer: 2, pool: ['butterfly', 'duck', 'cat']},
        {x: 660, y: 555, scale: 0.98, layer: 2, pool: ['mushroom', 'dog', 'flower']},
        {x: 835, y: 545, scale: 0.95, layer: 2, pool: ['plantPot', 'sunflower', 'fox']},
      ];

    case 'animals':
      return [
        {x: 155, y: 128, scale: 1.05, layer: 0, pool: ['sun', 'cloud']},
        {x: 510, y: 122, scale: 1.0, layer: 0, pool: ['cloud', 'bird']},
        {x: 825, y: 135, scale: 0.92, layer: 0, pool: ['butterfly', 'balloon']},
        {x: 130, y: 315, scale: 1.16, layer: 1, pool: ['tree', 'pineTree']},
        {x: 875, y: 320, scale: 1.14, layer: 1, pool: ['pineTree', 'tree']},
        {x: 315, y: 410, scale: 1.05, layer: 1, pool: ['fox', 'panda', 'cat']},
        {x: 545, y: 415, scale: 1.04, layer: 1, pool: ['dog', 'bunny', 'penguin']},
        {x: 735, y: 428, scale: 1.0, layer: 1, pool: ['frog', 'duck', 'dino']},
        {x: 215, y: 560, scale: 0.98, layer: 2, pool: ['bunny', 'duck', 'mushroom']},
        {x: 455, y: 568, scale: 0.96, layer: 2, pool: ['flower', 'apple', 'beachBall']},
        {x: 675, y: 565, scale: 0.96, layer: 2, pool: ['penguin', 'cat', 'sunflower']},
        {x: 855, y: 558, scale: 0.94, layer: 2, pool: ['butterfly', 'fox', 'dog']},
      ];

    case 'cartoons':
      return [
        {x: 165, y: 135, scale: 1.0, layer: 0, pool: ['sun', 'hotAirBalloon']},
        {x: 480, y: 125, scale: 0.95, layer: 0, pool: ['cloud', 'rocket']},
        {x: 825, y: 135, scale: 0.95, layer: 0, pool: ['balloon', 'bird']},
        {x: 230, y: 385, scale: 1.12, layer: 1, pool: ['robot', 'dino']},
        {x: 500, y: 392, scale: 1.15, layer: 1, pool: ['monster', 'robot']},
        {x: 775, y: 390, scale: 1.12, layer: 1, pool: ['dino', 'panda']},
        {x: 135, y: 545, scale: 0.98, layer: 2, pool: ['rocket', 'balloon', 'cake']},
        {x: 365, y: 558, scale: 0.96, layer: 2, pool: ['giftBox', 'guitar', 'frog']},
        {x: 635, y: 558, scale: 0.96, layer: 2, pool: ['iceCream', 'cupcake', 'hat']},
        {x: 865, y: 545, scale: 0.98, layer: 2, pool: ['monster', 'beachBall']},
        {x: 365, y: 245, scale: 0.85, layer: 0, pool: ['balloon', 'butterfly']},
      ];

    case 'kids-toys':
      return [
        {x: 165, y: 175, scale: 0.98, layer: 0, pool: ['wallClock', 'balloon']},
        {x: 500, y: 172, scale: 0.95, layer: 0, pool: ['framedArt', 'balloon']},
        {x: 835, y: 175, scale: 0.98, layer: 0, pool: ['balloon', 'framedArt']},
        {x: 145, y: 375, scale: 1.1, layer: 1, pool: ['bookshelf', 'rocket']},
        {x: 855, y: 395, scale: 1.05, layer: 1, pool: ['toyTrain', 'teddyBear']},
        {x: 335, y: 415, scale: 1.04, layer: 1, pool: ['teddyBear', 'robot']},
        {x: 660, y: 418, scale: 1.04, layer: 1, pool: ['blocks', 'giftBox']},
        {x: 225, y: 558, scale: 0.98, layer: 2, pool: ['toyTrain', 'beachBall']},
        {x: 455, y: 562, scale: 0.96, layer: 2, pool: ['beachBall', 'blocks', 'car']},
        {x: 650, y: 562, scale: 0.95, layer: 2, pool: ['giftBox', 'duck', 'guitar']},
        {x: 845, y: 558, scale: 0.96, layer: 2, pool: ['dino', 'bunny', 'hat']},
      ];

    case 'food-fruits':
      return [
        {x: 175, y: 185, scale: 0.98, layer: 0, pool: ['framedArt', 'wallClock']},
        {x: 825, y: 185, scale: 0.98, layer: 0, pool: ['wallClock', 'balloon']},
        {x: 165, y: 395, scale: 1.08, layer: 1, pool: ['watermelon', 'pineapple']},
        {x: 345, y: 390, scale: 1.08, layer: 1, pool: ['cake', 'cupcake']},
        {x: 525, y: 392, scale: 1.08, layer: 1, pool: ['pineapple', 'watermelon']},
        {x: 705, y: 388, scale: 1.08, layer: 1, pool: ['iceCream', 'cake']},
        {x: 860, y: 396, scale: 1.02, layer: 1, pool: ['apple', 'teapot']},
        {x: 220, y: 558, scale: 1.04, layer: 2, pool: ['pizzaSlice', 'apple']},
        {x: 435, y: 562, scale: 1.04, layer: 2, pool: ['cupcake', 'iceCream']},
        {x: 645, y: 562, scale: 1.02, layer: 2, pool: ['mug', 'pizzaSlice']},
        {x: 830, y: 558, scale: 1.0, layer: 2, pool: ['apple', 'giftBox', 'flower']},
      ];

    case 'nature':
      return [
        {x: 170, y: 120, scale: 1.05, layer: 0, pool: ['sun', 'cloud']},
        {x: 505, y: 112, scale: 0.96, layer: 0, pool: ['cloud', 'hotAirBalloon']},
        {x: 825, y: 130, scale: 0.95, layer: 0, pool: ['bird', 'cloud']},
        {x: 125, y: 325, scale: 1.24, layer: 1, pool: ['pineTree', 'tree']},
        {x: 315, y: 340, scale: 1.05, layer: 1, pool: ['pineTree', 'birdhouse']},
        {x: 705, y: 345, scale: 1.08, layer: 1, pool: ['tree', 'pineTree']},
        {x: 875, y: 328, scale: 1.22, layer: 1, pool: ['pineTree', 'tree']},
        {x: 495, y: 420, scale: 0.96, layer: 1, pool: ['fox', 'bunny', 'sunflower']},
        {x: 195, y: 545, scale: 0.98, layer: 2, pool: ['mushroom', 'flower']},
        {x: 385, y: 565, scale: 0.96, layer: 2, pool: ['frog', 'duck', 'mushroom']},
        {x: 655, y: 560, scale: 0.96, layer: 2, pool: ['flower', 'butterfly', 'panda']},
        {x: 835, y: 550, scale: 0.96, layer: 2, pool: ['sunflower', 'fox', 'bird']},
      ];

    case 'cities':
      return [
        {x: 165, y: 120, scale: 1.0, layer: 0, pool: ['sun', 'hotAirBalloon']},
        {x: 485, y: 112, scale: 0.96, layer: 0, pool: ['cloud', 'bird']},
        {x: 820, y: 125, scale: 0.98, layer: 0, pool: ['hotAirBalloon', 'cloud']},
        {x: 130, y: 398, scale: 1.05, layer: 1, pool: ['streetLamp', 'tree']},
        {x: 870, y: 398, scale: 1.05, layer: 1, pool: ['streetLamp', 'palmTree']},
        {x: 300, y: 438, scale: 0.95, layer: 1, pool: ['plantPot', 'shoppingBag']},
        {x: 705, y: 438, scale: 0.95, layer: 1, pool: ['wallClock', 'birdhouse']},
        {x: 245, y: 565, scale: 1.08, layer: 2, pool: ['car', 'scooter']},
        {x: 525, y: 568, scale: 1.08, layer: 2, pool: ['bus', 'car']},
        {x: 790, y: 562, scale: 1.02, layer: 2, pool: ['scooter', 'dog', 'shoppingBag']},
        {x: 455, y: 435, scale: 0.88, layer: 1, pool: ['cat', 'balloon', 'flower']},
      ];

    case 'beaches':
      return [
        {x: 170, y: 120, scale: 1.08, layer: 0, pool: ['sun', 'cloud']},
        {x: 515, y: 112, scale: 0.96, layer: 0, pool: ['cloud', 'bird']},
        {x: 815, y: 128, scale: 0.96, layer: 0, pool: ['hotAirBalloon', 'bird']},
        {x: 295, y: 295, scale: 0.98, layer: 1, pool: ['sailboat']},
        {x: 715, y: 302, scale: 0.92, layer: 1, pool: ['sailboat', 'duck']},
        {x: 120, y: 375, scale: 1.24, layer: 1, pool: ['palmTree']},
        {x: 880, y: 382, scale: 1.2, layer: 1, pool: ['palmTree']},
        {x: 365, y: 455, scale: 1.12, layer: 1, pool: ['umbrella']},
        {x: 660, y: 472, scale: 1.05, layer: 1, pool: ['sandcastle', 'umbrella']},
        {x: 215, y: 568, scale: 0.95, layer: 2, pool: ['beachBall', 'surfboard']},
        {x: 495, y: 572, scale: 0.92, layer: 2, pool: ['crab', 'penguin']},
        {x: 775, y: 568, scale: 0.96, layer: 2, pool: ['surfboard', 'iceCream', 'crab']},
      ];

    case 'vehicles':
      return [
        {x: 165, y: 122, scale: 1.05, layer: 0, pool: ['sun', 'cloud']},
        {x: 495, y: 118, scale: 0.96, layer: 0, pool: ['hotAirBalloon', 'cloud']},
        {x: 815, y: 126, scale: 0.94, layer: 0, pool: ['bird', 'hotAirBalloon']},
        {x: 120, y: 342, scale: 1.15, layer: 1, pool: ['tree', 'streetLamp']},
        {x: 880, y: 345, scale: 1.15, layer: 1, pool: ['streetLamp', 'pineTree']},
        {x: 350, y: 375, scale: 0.98, layer: 1, pool: ['toyTrain', 'bus']},
        {x: 675, y: 378, scale: 0.98, layer: 1, pool: ['car', 'scooter']},
        {x: 210, y: 540, scale: 1.15, layer: 2, pool: ['bus', 'car']},
        {x: 520, y: 548, scale: 1.12, layer: 2, pool: ['car', 'toyTrain']},
        {x: 805, y: 542, scale: 1.08, layer: 2, pool: ['scooter', 'rocket']},
        {x: 500, y: 365, scale: 0.88, layer: 1, pool: ['balloon', 'plantPot', 'dog']},
      ];

    case 'shopping-stores':
      return [
        {x: 170, y: 205, scale: 0.95, layer: 0, pool: ['wallClock', 'balloon']},
        {x: 830, y: 205, scale: 0.95, layer: 0, pool: ['balloon', 'framedArt']},
        {x: 185, y: 382, scale: 1.05, layer: 1, pool: ['shoppingBag', 'giftBox']},
        {x: 365, y: 385, scale: 1.02, layer: 1, pool: ['hat', 'teddyBear']},
        {x: 545, y: 385, scale: 1.02, layer: 1, pool: ['cake', 'cupcake']},
        {x: 725, y: 382, scale: 1.02, layer: 1, pool: ['plantPot', 'flower']},
        {x: 870, y: 392, scale: 0.98, layer: 1, pool: ['apple', 'watermelon']},
        {x: 205, y: 558, scale: 1.0, layer: 2, pool: ['giftBox', 'shoppingBag']},
        {x: 425, y: 562, scale: 0.98, layer: 2, pool: ['blocks', 'beachBall', 'hat']},
        {x: 645, y: 562, scale: 0.98, layer: 2, pool: ['cat', 'dog', 'shoppingBag']},
        {x: 830, y: 558, scale: 0.98, layer: 2, pool: ['iceCream', 'giftBox', 'guitar']},
      ];

    case 'funny-pictures':
      return [
        {x: 165, y: 145, scale: 0.98, layer: 0, pool: ['sun', 'balloon']},
        {x: 500, y: 138, scale: 0.94, layer: 0, pool: ['hotAirBalloon', 'cloud']},
        {x: 830, y: 145, scale: 0.98, layer: 0, pool: ['rocket', 'balloon']},
        {x: 215, y: 388, scale: 1.15, layer: 1, pool: ['dino', 'penguin']},
        {x: 500, y: 386, scale: 1.16, layer: 1, pool: ['frog', 'cat', 'panda']},
        {x: 785, y: 390, scale: 1.15, layer: 1, pool: ['robot', 'monster']},
        {x: 140, y: 556, scale: 0.98, layer: 2, pool: ['pizzaSlice', 'guitar', 'hat']},
        {x: 345, y: 562, scale: 0.96, layer: 2, pool: ['iceCream', 'scooter', 'watermelon']},
        {x: 645, y: 562, scale: 0.96, layer: 2, pool: ['cupcake', 'crab', 'duck']},
        {x: 865, y: 556, scale: 0.98, layer: 2, pool: ['pineapple', 'wateringCan', 'beachBall']},
        {x: 350, y: 240, scale: 0.85, layer: 0, pool: ['butterfly', 'bird']},
      ];

    case 'cars':
      return [
        {x: 165, y: 122, scale: 1.05, layer: 0, pool: ['sun', 'cloud']},
        {x: 505, y: 118, scale: 0.96, layer: 0, pool: ['hotAirBalloon', 'cloud']},
        {x: 830, y: 125, scale: 0.95, layer: 0, pool: ['bird', 'balloon']},
        {x: 140, y: 345, scale: 1.12, layer: 1, pool: ['trafficLight', 'racingFlag']},
        {x: 345, y: 355, scale: 1.02, layer: 1, pool: ['trophy', 'racingFlag']},
        {x: 665, y: 355, scale: 1.02, layer: 1, pool: ['racingFlag', 'streetLamp']},
        {x: 865, y: 345, scale: 1.12, layer: 1, pool: ['trafficLight', 'tree']},
        {x: 215, y: 505, scale: 1.14, layer: 2, pool: ['raceCar', 'policeCar']},
        {x: 515, y: 495, scale: 1.12, layer: 2, pool: ['jeep', 'car']},
        {x: 805, y: 505, scale: 1.14, layer: 2, pool: ['policeCar', 'raceCar']},
        {x: 355, y: 595, scale: 0.96, layer: 2, pool: ['scooter', 'trophy']},
        {x: 685, y: 595, scale: 0.96, layer: 2, pool: ['car', 'jeep']},
      ];

    case 'birds':
      return [
        {x: 155, y: 125, scale: 1.05, layer: 0, pool: ['sun', 'cloud']},
        {x: 495, y: 118, scale: 0.98, layer: 0, pool: ['cloud', 'bird']},
        {x: 825, y: 132, scale: 0.96, layer: 0, pool: ['bird', 'butterfly']},
        {x: 135, y: 318, scale: 1.18, layer: 1, pool: ['tree', 'palmTree']},
        {x: 335, y: 348, scale: 1.08, layer: 1, pool: ['parrot', 'toucan']},
        {x: 525, y: 340, scale: 1.08, layer: 1, pool: ['owl', 'birdhouse']},
        {x: 720, y: 352, scale: 1.08, layer: 1, pool: ['toucan', 'parrot']},
        {x: 880, y: 325, scale: 1.16, layer: 1, pool: ['tree', 'birdhouse']},
        {x: 205, y: 545, scale: 1.04, layer: 2, pool: ['peacock', 'flamingo']},
        {x: 445, y: 562, scale: 1.02, layer: 2, pool: ['nest', 'duck']},
        {x: 665, y: 552, scale: 1.04, layer: 2, pool: ['flamingo', 'peacock']},
        {x: 855, y: 555, scale: 0.98, layer: 2, pool: ['flower', 'owl', 'butterfly']},
      ];

    case 'homes':
      return [
        {x: 165, y: 122, scale: 1.05, layer: 0, pool: ['sun', 'cloud']},
        {x: 495, y: 116, scale: 0.98, layer: 0, pool: ['cloud', 'hotAirBalloon']},
        {x: 830, y: 128, scale: 0.95, layer: 0, pool: ['bird', 'balloon']},
        {x: 205, y: 350, scale: 1.16, layer: 1, pool: ['cottage', 'windmill']},
        {x: 500, y: 340, scale: 1.18, layer: 1, pool: ['castle', 'treehouse']},
        {x: 800, y: 352, scale: 1.16, layer: 1, pool: ['windmill', 'cottage']},
        {x: 130, y: 530, scale: 1.0, layer: 2, pool: ['mailbox', 'tree']},
        {x: 335, y: 545, scale: 0.98, layer: 2, pool: ['tent', 'dog', 'wateringCan']},
        {x: 525, y: 560, scale: 0.94, layer: 2, pool: ['flower', 'sunflower', 'cat']},
        {x: 715, y: 548, scale: 0.98, layer: 2, pool: ['tree', 'bunny', 'plantPot']},
        {x: 875, y: 540, scale: 1.0, layer: 2, pool: ['mailbox', 'birdhouse', 'sunflower']},
      ];

    case 'dragons':
      return [
        {x: 165, y: 122, scale: 1.0, layer: 0, pool: ['sun', 'cloud']},
        {x: 500, y: 118, scale: 0.98, layer: 0, pool: ['cloud', 'hotAirBalloon']},
        {x: 835, y: 128, scale: 0.96, layer: 0, pool: ['bird', 'balloon']},
        {x: 175, y: 342, scale: 1.14, layer: 1, pool: ['castle', 'magicCrystal']},
        {x: 495, y: 365, scale: 1.24, layer: 1, pool: ['dragon']},
        {x: 815, y: 352, scale: 1.12, layer: 1, pool: ['magicCrystal', 'pineTree']},
        {x: 145, y: 548, scale: 1.02, layer: 2, pool: ['treasureChest', 'shield']},
        {x: 345, y: 558, scale: 1.0, layer: 2, pool: ['babyDragon', 'dragonEgg']},
        {x: 545, y: 565, scale: 0.98, layer: 2, pool: ['crown', 'dragonEgg']},
        {x: 725, y: 558, scale: 1.0, layer: 2, pool: ['shield', 'treasureChest']},
        {x: 875, y: 548, scale: 0.98, layer: 2, pool: ['babyDragon', 'magicCrystal']},
      ];
  }
}

// Single source of truth: deterministically builds items AND exact hit coordinates
export function buildLevelScene(level: LevelConfig): BuiltSceneData {
  const rng = createRng(level.seed);
  const palette = PALETTES[level.paletteIndex % PALETTES.length];
  const slots = getCategorySlots(level.category);
  const colorsShuffled = shuffle(rng, palette.propColors);

  const items: PlacedItem[] = slots.map((slot, idx) => {
    const kind = pick(rng, slot.pool);
    const baseColor = colorsShuffled[idx % colorsShuffled.length];
    const altColor = HIGH_CONTRAST_ALT[baseColor] ?? '#FACC15';
    const secondary = colorsShuffled[(idx + 3) % colorsShuffled.length];
    // Slight organic position jitter keeps rooms feeling lively while remaining predictable
    const jitterX = (rng() - 0.5) * 28;
    const jitterY = (rng() - 0.5) * 18;
    const x = Math.max(85, Math.min(SCENE_WIDTH - 85, slot.x + jitterX));
    const y = Math.max(85, Math.min(SCENE_HEIGHT - 80, slot.y + jitterY));
    const facing: 1 | -1 = rng() > 0.5 ? 1 : -1;

    return {
      id: `${level.id}-${idx}`,
      kind,
      x: Math.round(x),
      y: Math.round(y),
      scale: slot.scale,
      layer: slot.layer,
      color: baseColor,
      altColor,
      secondary,
      facing,
      diffType: null,
      seedOffset: Math.floor(rng() * 100),
    };
  });

  // Choose guaranteed non-overlapping visible differences
  const candidates = shuffle(
    rng,
    items.map((it, idx) => ({it, idx})),
  );

  const chosen: PlacedItem[] = [];
  const minDist = 130;

  for (const {it} of candidates) {
    if (chosen.length >= level.diffCount) break;
    const tooClose = chosen.some((c) => Math.hypot(c.x - it.x, c.y - it.y) < minDist);
    if (tooClose) continue;
    chosen.push(it);
  }

  // Fallback pass with slightly smaller spacing if needed for Expert 7-diff scenes
  if (chosen.length < level.diffCount) {
    for (const {it} of candidates) {
      if (chosen.length >= level.diffCount) break;
      if (chosen.includes(it)) continue;
      const tooClose = chosen.some((c) => Math.hypot(c.x - it.x, c.y - it.y) < 92);
      if (tooClose) continue;
      chosen.push(it);
    }
  }

  const allDiffTypes: DiffType[] = ['color', 'missing', 'variant', 'scale', 'extra', 'flip'];
  const typeDeck = shuffle(rng, allDiffTypes);

  const differences: DifferenceSpot[] = chosen.map((item, i) => {
    let dt = typeDeck[i % typeDeck.length];
    if (dt === 'flip' && !FLIPPABLE_PROPS.has(item.kind)) {
      dt = i % 2 === 0 ? 'color' : 'variant';
    }
    // Keep at most 1-2 'missing' differences per level so boards feel rich and rewarding
    if (dt === 'missing' && chosen.filter((c) => c.diffType === 'missing').length >= 2) {
      dt = 'color';
    }
    item.diffType = dt;

    const ringRadius = Math.round(Math.max(46, Math.min(68, 52 * item.scale)));
    // Generous fair hit radius on Easy/Medium, slightly crisper on Hard/Expert
    const hitBonus =
      level.difficulty === 'easy' ? 20 : level.difficulty === 'medium' ? 14 : level.difficulty === 'hard' ? 10 : 7;

    return {
      id: `diff-${item.id}`,
      label: FRIENDLY_NAMES[item.kind] ?? 'Hidden Detail',
      cx: item.x,
      cy: item.y,
      ringRadius,
      hitRadius: ringRadius + hitBonus,
      type: dt,
    };
  });

  // Sort back-to-front by layer then y so overlaps always obey perspective
  items.sort((a, b) => a.layer - b.layer || a.y - b.y);

  return {items, differences, palette};
}

// Rich architectural and natural category-specific backdrops
const SceneBackdrop: React.FC<{category: PictureCategory; palette: ScenePalette; uid: string}> = ({
  category,
  palette,
  uid,
}) => {
  const skyGrad = `sky-${uid}`;
  const gndGrad = `gnd-${uid}`;

  return (
    <g>
      <defs>
        <linearGradient id={skyGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.skyTop} />
          <stop offset="100%" stopColor={palette.skyBottom} />
        </linearGradient>
        <linearGradient id={gndGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.groundTop} />
          <stop offset="100%" stopColor={palette.groundBottom} />
        </linearGradient>
      </defs>

      {/* Base sky or upper wall */}
      <rect x={0} y={0} width={SCENE_WIDTH} height={SCENE_HEIGHT} fill={`url(#${skyGrad})`} />

      {(category === 'living-rooms' || category === 'bedrooms') && (
        <g>
          {/* Wallpaper subtle vertical stripes */}
          {Array.from({length: 14}).map((_, i) => (
            <rect key={i} x={i * 74} y={0} width={32} height={430} fill="#ffffff" opacity={0.18} />
          ))}
          {/* Sunny center window */}
          <rect x={340} y={64} width={320} height={220} rx={16} fill="#7DD3FC" stroke={INK} strokeWidth={5} />
          <rect x={340} y={210} width={320} height={74} fill="#86EFAC" />
          <circle cx={435} cy={135} r={30} fill="#FDE047" />
          <line x1={500} y1={64} x2={500} y2={284} stroke={INK} strokeWidth={5} />
          <line x1={340} y1={174} x2={660} y2={174} stroke={INK} strokeWidth={5} />
          {/* Curtains */}
          <path d="M322 52 Q368 150 326 296 L300 296 L300 52 Z" fill={palette.trim} stroke={INK} strokeWidth={3.5} opacity={0.92} />
          <path d="M678 52 Q632 150 674 296 L700 296 L700 52 Z" fill={palette.trim} stroke={INK} strokeWidth={3.5} opacity={0.92} />
          <rect x={286} y={44} width={428} height={14} rx={7} fill="#78350F" stroke={INK} strokeWidth={3} />
          {/* Wainscoting & floor */}
          <rect x={0} y={390} width={SCENE_WIDTH} height={36} fill="#FFFFFF" stroke={INK} strokeWidth={3} opacity={0.85} />
          <rect x={0} y={426} width={SCENE_WIDTH} height={274} fill="#E7C697" />
          {[472, 520, 570, 624, 678].map((ly) => (
            <line key={ly} x1={0} y1={ly} x2={SCENE_WIDTH} y2={ly} stroke="#B8905A" strokeWidth={2.5} opacity={0.55} />
          ))}
          {/* Cozy area rug */}
          <ellipse cx={500} cy={565} rx={360} ry={96} fill={palette.accentBg} stroke={palette.trim} strokeWidth={8} />
          <ellipse cx={500} cy={565} rx={322} ry={76} fill="none" stroke="#ffffff" strokeWidth={4} strokeDasharray="14 10" />
        </g>
      )}

      {category === 'kitchens' && (
        <g>
          {/* Subway tiles */}
          {Array.from({length: 7}).map((_, r) =>
            Array.from({length: 11}).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={c * 98 + (r % 2 === 0 ? 0 : -49)}
                y={r * 48 + 40}
                width={94}
                height={44}
                rx={4}
                fill="#ffffff"
                opacity={0.45}
                stroke="#cbd5e1"
                strokeWidth={1.5}
              />
            )),
          )}
          {/* Kitchen window */}
          <rect x={370} y={62} width={260} height={195} rx={12} fill="#BAE6FD" stroke={INK} strokeWidth={5} />
          <line x1={500} y1={62} x2={500} y2={257} stroke={INK} strokeWidth={4} />
          <rect x={0} y={392} width={SCENE_WIDTH} height={46} fill="#D6A46E" stroke={INK} strokeWidth={3.5} />
          <rect x={0} y={438} width={SCENE_WIDTH} height={262} fill="#FEF3C7" />
          {/* Checkered tile floor */}
          {Array.from({length: 4}).map((_, r) =>
            Array.from({length: 12}).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={c * 88}
                y={442 + r * 66}
                width={88}
                height={66}
                fill={(r + c) % 2 === 0 ? '#ffffff' : palette.trim}
                opacity={(r + c) % 2 === 0 ? 0.65 : 0.28}
              />
            )),
          )}
        </g>
      )}

      {(category === 'gardens' || category === 'animals') && (
        <g>
          {/* Rolling hills */}
          <ellipse cx={220} cy={380} rx={340} ry={155} fill="#A7F3D0" stroke="#34D399" strokeWidth={3} />
          <ellipse cx={790} cy={375} rx={360} ry={165} fill="#86EFAC" stroke="#22C55E" strokeWidth={3} />
          {/* Picket / rail fence */}
          <rect x={0} y={310} width={SCENE_WIDTH} height={16} fill="#FFFBEB" stroke={INK} strokeWidth={2.5} />
          <rect x={0} y={352} width={SCENE_WIDTH} height={16} fill="#FFFBEB" stroke={INK} strokeWidth={2.5} />
          {Array.from({length: 16}).map((_, i) => (
            <rect
              key={i}
              x={18 + i * 64}
              y={284}
              width={22}
              height={110}
              rx={5}
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth={2.4}
            />
          ))}
          {/* Meadow ground */}
          <rect x={0} y={388} width={SCENE_WIDTH} height={312} fill={`url(#${gndGrad})`} />
          {/* Stepping stone path */}
          <ellipse cx={500} cy={520} rx={120} ry={34} fill="#FEF3C7" stroke="#D6C08D" strokeWidth={4} />
          <ellipse cx={470} cy={595} rx={145} ry={38} fill="#FEF3C7" stroke="#D6C08D" strokeWidth={4} />
          <ellipse cx={530} cy={665} rx={170} ry={40} fill="#FEF3C7" stroke="#D6C08D" strokeWidth={4} />
        </g>
      )}

      {(category === 'cartoons' || category === 'funny-pictures') && (
        <g>
          {/* Cheerful sunburst rays */}
          {Array.from({length: 12}).map((_, i) => (
            <polygon
              key={i}
              points="500,320 440,-60 560,-60"
              fill="#ffffff"
              opacity={0.22}
              transform={`rotate(${i * 30} 500 320)`}
            />
          ))}
          {/* Playful wavy hills */}
          <path d="M0 390 Q240 315 500 375 T1000 355 L1000 700 L0 700 Z" fill={`url(#${gndGrad})`} stroke={INK} strokeWidth={3.5} />
          {/* Bunting flags */}
          <path d="M0 44 Q250 105 500 44 T1000 44" fill="none" stroke={INK} strokeWidth={3} />
          {[60, 145, 230, 315, 400, 585, 670, 755, 840, 925].map((fx, i) => (
            <polygon
              key={fx}
              points={`${fx - 20},54 ${fx + 20},54 ${fx},98`}
              fill={palette.propColors[i % palette.propColors.length]}
              stroke={INK}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          ))}
        </g>
      )}

      {category === 'kids-toys' && (
        <g>
          {/* Polka dot playroom wall */}
          {Array.from({length: 5}).map((_, r) =>
            Array.from({length: 10}).map((__, c) => (
              <circle
                key={`${r}-${c}`}
                cx={c * 110 + (r % 2) * 55}
                cy={r * 78 + 40}
                r={11}
                fill="#ffffff"
                opacity={0.4}
              />
            )),
          )}
          {/* Bunting garland */}
          <path d="M0 36 Q500 130 1000 36" fill="none" stroke={INK} strokeWidth={3} />
          {[90, 200, 310, 420, 580, 690, 800, 910].map((fx, i) => (
            <polygon
              key={fx}
              points={`${fx - 24},62 ${fx + 24},62 ${fx},108`}
              fill={palette.propColors[i % palette.propColors.length]}
              stroke={INK}
              strokeWidth={2.5}
            />
          ))}
          {/* Colorful foam play mat */}
          <rect x={0} y={405} width={SCENE_WIDTH} height={295} fill="#FEF3C7" stroke={INK} strokeWidth={3.5} />
          <rect x={0} y={405} width={250} height={150} fill="#93C5FD" opacity={0.45} />
          <rect x={250} y={405} width={250} height={150} fill="#86EFAC" opacity={0.45} />
          <rect x={500} y={405} width={250} height={150} fill="#FCA5A5" opacity={0.45} />
          <rect x={750} y={405} width={250} height={150} fill="#FDE047" opacity={0.45} />
        </g>
      )}

      {category === 'food-fruits' && (
        <g>
          {/* Striped cafe awning top */}
          {Array.from({length: 10}).map((_, i) => (
            <path
              key={i}
              d={`M${i * 100} 0 L${i * 100 + 100} 0 L${i * 100 + 100} 72 Q${i * 100 + 50} 104 ${i * 100} 72 Z`}
              fill={i % 2 === 0 ? palette.trim : '#ffffff'}
              stroke={INK}
              strokeWidth={3}
            />
          ))}
          {/* Bistro counter */}
          <rect x={0} y={392} width={SCENE_WIDTH} height={308} fill="#E7B98A" stroke={INK} strokeWidth={4} />
          {/* Gingham runner */}
          <rect x={70} y={452} width={860} height={195} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          {Array.from({length: 12}).map((_, i) => (
            <rect key={i} x={86 + i * 70} y={454} width={30} height={191} fill={palette.trim} opacity={0.22} />
          ))}
          {Array.from({length: 3}).map((_, i) => (
            <rect key={i} x={72} y={472 + i * 62} width={856} height={24} fill={palette.trim} opacity={0.22} />
          ))}
        </g>
      )}

      {category === 'nature' && (
        <g>
          {/* Distant snow-capped mountains */}
          <polygon points="-40,420 190,145 420,420" fill="#64748B" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <polygon points="122,226 190,145 258,226 218,214 190,234 156,214" fill="#FFFFFF" />
          <polygon points="280,420 535,120 790,420" fill="#475569" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <polygon points="461,208 535,120 609,208 564,196 535,218 498,196" fill="#FFFFFF" />
          <polygon points="620,420 845,170 1060,420" fill="#64748B" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <polygon points="784,238 845,170 906,238 868,226 845,244 816,226" fill="#FFFFFF" />
          {/* Forest valley */}
          <rect x={0} y={392} width={SCENE_WIDTH} height={308} fill={`url(#${gndGrad})`} />
          {/* Winding crystal river */}
          <path d="M510 392 C410 470 610 530 430 700 L640 700 C740 530 520 465 570 392 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth={4} />
          <path d="M490 480 Q535 495 575 480" stroke="#E0F2FE" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M475 595 Q540 610 600 595" stroke="#E0F2FE" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      )}

      {category === 'cities' && (
        <g>
          {/* Pastel townhouse silhouettes */}
          {[
            {x: 30, w: 185, h: 290, c: '#FDE68A'},
            {x: 210, w: 205, h: 325, c: '#FBCFE8'},
            {x: 410, w: 180, h: 270, c: '#BFDBFE'},
            {x: 585, w: 210, h: 315, c: '#A7F3D0'},
            {x: 790, w: 185, h: 280, c: '#FED7AA'},
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={425 - b.h} width={b.w} height={b.h} rx={8} fill={b.c} stroke={INK} strokeWidth={3.5} />
              {[0, 1].map((col) =>
                [0, 1].map((row) => (
                  <rect
                    key={`${col}-${row}`}
                    x={b.x + 30 + col * 72}
                    y={465 - b.h + row * 78}
                    width={46}
                    height={54}
                    rx={8}
                    fill="#E0F2FE"
                    stroke={INK}
                    strokeWidth={2.8}
                  />
                )),
              )}
            </g>
          ))}
          {/* Sidewalk & street */}
          <rect x={0} y={422} width={SCENE_WIDTH} height={58} fill="#E2E8F0" stroke={INK} strokeWidth={3.5} />
          <rect x={0} y={480} width={SCENE_WIDTH} height={220} fill="#64748B" stroke={INK} strokeWidth={3.5} />
          <line x1={0} y1={590} x2={SCENE_WIDTH} y2={590} stroke="#FDE047" strokeWidth={9} strokeDasharray="48 34" />
        </g>
      )}

      {category === 'beaches' && (
        <g>
          {/* Ocean */}
          <rect x={0} y={248} width={SCENE_WIDTH} height={165} fill="#0EA5E9" />
          <rect x={0} y={248} width={SCENE_WIDTH} height={42} fill="#38BDF8" opacity={0.6} />
          {/* Gentle wave highlights */}
          <path d="M40 315 Q120 300 200 315 T360 315" stroke="#E0F2FE" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M580 342 Q660 326 740 342 T900 342" stroke="#E0F2FE" strokeWidth={5} fill="none" strokeLinecap="round" />
          {/* Foam shore */}
          <path d="M0 398 Q240 365 500 398 T1000 388 L1000 700 L0 700 Z" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth={4} />
          {/* Golden beach sand */}
          <path d="M0 422 Q240 390 500 422 T1000 412 L1000 700 L0 700 Z" fill="#FDE68A" stroke="#EAB308" strokeWidth={3} />
        </g>
      )}

      {category === 'vehicles' && (
        <g>
          {/* Distant gentle hills */}
          <ellipse cx={260} cy={388} rx={360} ry={130} fill="#A7F3D0" stroke="#34D399" strokeWidth={3} />
          <ellipse cx={780} cy={392} rx={340} ry={120} fill="#86EFAC" stroke="#22C55E" strokeWidth={3} />
          {/* Grass strip */}
          <rect x={0} y={392} width={SCENE_WIDTH} height={42} fill="#4ADE80" stroke={INK} strokeWidth={3} />
          {/* Road */}
          <rect x={0} y={434} width={SCENE_WIDTH} height={266} fill="#475569" stroke={INK} strokeWidth={3.5} />
          <line x1={0} y1={568} x2={SCENE_WIDTH} y2={568} stroke="#FACC15" strokeWidth={10} strokeDasharray="52 36" />
          <line x1={0} y1={452} x2={SCENE_WIDTH} y2={452} stroke="#FFFFFF" strokeWidth={4} opacity={0.55} />
          <line x1={0} y1={680} x2={SCENE_WIDTH} y2={680} stroke="#FFFFFF" strokeWidth={4} opacity={0.55} />
        </g>
      )}

      {category === 'shopping-stores' && (
        <g>
          {/* Display shelves background */}
          <rect x={70} y={135} width={860} height={280} rx={16} fill="#FFFBEB" stroke={INK} strokeWidth={4} />
          <rect x={70} y={288} width={860} height={18} fill="#D6A46E" stroke={INK} strokeWidth={3} />
          {/* Striped shop awning */}
          {Array.from({length: 10}).map((_, i) => (
            <path
              key={i}
              d={`M${i * 100} 0 L${i * 100 + 100} 0 L${i * 100 + 100} 96 Q${i * 100 + 50} 130 ${i * 100} 96 Z`}
              fill={i % 2 === 0 ? palette.trim : '#ffffff'}
              stroke={INK}
              strokeWidth={3.2}
            />
          ))}
          {/* Shop checkered floor */}
          <rect x={0} y={415} width={SCENE_WIDTH} height={285} fill="#F8FAFC" stroke={INK} strokeWidth={3.5} />
          {Array.from({length: 4}).map((_, r) =>
            Array.from({length: 12}).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={c * 88}
                y={418 + r * 72}
                width={88}
                height={72}
                fill={(r + c) % 2 === 0 ? palette.accentBg : '#FFFFFF'}
              />
            )),
          )}
        </g>
      )}

      {category === 'cars' && (
        <g>
          {/* Sunny grandstands & hills */}
          <ellipse cx={250} cy={350} rx={360} ry={130} fill="#A7F3D0" stroke="#34D399" strokeWidth={3} />
          <ellipse cx={790} cy={355} rx={340} ry={125} fill="#86EFAC" stroke="#22C55E" strokeWidth={3} />
          {/* Grandstand canopy */}
          <rect x={235} y={248} width={530} height={86} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} />
          <rect x={225} y={232} width={550} height={26} rx={8} fill={palette.trim} stroke={INK} strokeWidth={3.2} />
          {/* Red/white racing curb top */}
          <rect x={0} y={376} width={SCENE_WIDTH} height={22} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />
          {Array.from({length: 16}).map((_, i) => (
            <rect key={i} x={i * 64} y={376} width={32} height={22} fill="#EF4444" />
          ))}
          {/* Wide asphalt racetrack */}
          <rect x={0} y={398} width={SCENE_WIDTH} height={278} fill="#334155" stroke={INK} strokeWidth={3.5} />
          <line x1={0} y1={542} x2={SCENE_WIDTH} y2={542} stroke="#FDE047" strokeWidth={9} strokeDasharray="54 34" />
          {/* Checkered finish strip */}
          {Array.from({length: 8}).map((_, r) =>
            [0, 1].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={480 + c * 20}
                y={400 + r * 34}
                width={20}
                height={34}
                fill={(r + c) % 2 === 0 ? '#FFFFFF' : '#0F172A'}
                opacity={0.78}
              />
            )),
          )}
          {/* Bottom curb */}
          <rect x={0} y={676} width={SCENE_WIDTH} height={24} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />
          {Array.from({length: 16}).map((_, i) => (
            <rect key={i} x={i * 64} y={676} width={32} height={24} fill="#EF4444" />
          ))}
        </g>
      )}

      {category === 'birds' && (
        <g>
          {/* Misty forest canopy hills */}
          <ellipse cx={210} cy={380} rx={340} ry={165} fill="#99F6E4" stroke="#2DD4BF" strokeWidth={3} />
          <ellipse cx={800} cy={375} rx={360} ry={165} fill="#86EFAC" stroke="#22C55E" strokeWidth={3} />
          {/* Distant waterfall ribbon */}
          <path d="M485 215 Q510 310 475 415 L545 415 Q555 310 535 215 Z" fill="#7DD3FC" opacity={0.72} />
          {/* Big mossy horizontal tree branch */}
          <path d="M-20 356 Q280 398 540 368 T1020 360" stroke="#78350F" strokeWidth={24} fill="none" strokeLinecap="round" />
          <path d="M-20 356 Q280 398 540 368 T1020 360" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
          {/* Sanctuary meadow ground */}
          <rect x={0} y={405} width={SCENE_WIDTH} height={295} fill={`url(#${gndGrad})`} />
          {/* Small sparkling pond */}
          <ellipse cx={455} cy={595} rx={210} ry={66} fill="#38BDF8" stroke="#0284C7" strokeWidth={4} />
          <ellipse cx={420} cy={582} rx={65} ry={12} fill="#BAE6FD" opacity={0.65} />
        </g>
      )}

      {category === 'homes' && (
        <g>
          {/* Rolling village hills */}
          <ellipse cx={240} cy={390} rx={380} ry={145} fill="#BBF7D0" stroke="#4ADE80" strokeWidth={3} />
          <ellipse cx={790} cy={385} rx={380} ry={155} fill="#86EFAC" stroke="#22C55E" strokeWidth={3} />
          {/* Low stone wall / hedge */}
          <rect x={0} y={396} width={SCENE_WIDTH} height={36} rx={12} fill="#4ADE80" stroke="#15803D" strokeWidth={3} />
          {/* Village lawn */}
          <rect x={0} y={418} width={SCENE_WIDTH} height={282} fill={`url(#${gndGrad})`} />
          {/* Winding cobblestone lane */}
          <path d="M-20 515 Q260 475 510 535 T1020 510 L1020 620 Q740 650 510 615 T-20 610 Z" fill="#FDE68A" stroke="#D6C08D" strokeWidth={4} />
          {[120, 260, 410, 560, 720, 860].map((cx, idx) => (
            <ellipse
              key={cx}
              cx={cx}
              cy={560 + (idx % 2 === 0 ? -12 : 12)}
              rx={28}
              ry={12}
              fill="#FEF3C7"
              stroke="#C9B381"
              strokeWidth={2}
            />
          ))}
        </g>
      )}

      {category === 'dragons' && (
        <g>
          {/* Dramatic fantasy canyon sky glow */}
          <circle cx={500} cy={290} r={195} fill="#FEF08A" opacity={0.35} />
          {/* Twin mystical peaks / volcano silhouette */}
          <polygon points="-40,440 215,120 450,440" fill="#6D28D9" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <polygon points="175,172 215,120 255,172" fill="#F59E0B" />
          <polygon points="540,440 800,130 1060,440" fill="#5B21B6" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <polygon points="758,180 800,130 842,180" fill="#F43F5E" />
          {/* Center mesa ridge */}
          <ellipse cx={500} cy={432} rx={360} ry={76} fill="#A78BFA" stroke={INK} strokeWidth={3.5} />
          {/* Golden canyon floor */}
          <rect x={0} y={425} width={SCENE_WIDTH} height={275} fill="#FDE68A" stroke="#D97706" strokeWidth={3.5} />
          {/* Glowing crystal river */}
          <path d="M440 425 C340 505 560 560 390 700 L600 700 C700 560 480 500 545 425 Z" fill="#C084FC" stroke="#7E22CE" strokeWidth={3.5} opacity={0.7} />
          <ellipse cx={485} cy={510} rx={42} ry={8} fill="#F5D0FE" opacity={0.75} />
        </g>
      )}
    </g>
  );
};

interface PuzzleSceneProps {
  level: LevelConfig;
  variant: 'A' | 'B';
  sceneData?: BuiltSceneData;
  className?: string;
}

export const PuzzleScene: React.FC<PuzzleSceneProps> = React.memo(
  ({level, variant, sceneData, className}) => {
    const built = useMemo(() => sceneData ?? buildLevelScene(level), [level, sceneData]);
    const isVariantB = variant === 'B';
    const uid = `${level.id}-${variant}`;

    return (
      <svg
        viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
        className={className ?? 'w-full h-full block select-none'}
        role="img"
        aria-label={`${level.title} picture ${variant}`}
      >
        <SceneBackdrop category={level.category} palette={built.palette} uid={uid} />
        {built.items.map((item) => (
          <SceneProp
            key={item.id}
            kind={item.kind}
            x={item.x}
            y={item.y}
            scale={item.scale}
            color={item.color}
            altColor={item.altColor}
            secondary={item.secondary}
            facing={item.facing}
            diffType={item.diffType}
            isVariantB={isVariantB}
            seedOffset={item.seedOffset}
          />
        ))}
      </svg>
    );
  },
);
PuzzleScene.displayName = 'PuzzleScene';
