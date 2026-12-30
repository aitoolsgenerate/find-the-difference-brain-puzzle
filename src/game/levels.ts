import {hashString} from './prng';
import {CategoryMeta, Difficulty, LevelConfig, PictureCategory} from './types';

export const CATEGORY_META: Record<PictureCategory, CategoryMeta> = {
  'living-rooms': {
    id: 'living-rooms',
    label: 'Living Rooms',
    shortLabel: 'Living Room',
    accent: '#2563EB',
    bgTint: '#EFF6FF',
  },
  bedrooms: {
    id: 'bedrooms',
    label: 'Bedrooms',
    shortLabel: 'Bedroom',
    accent: '#7C3AED',
    bgTint: '#F5F3FF',
  },
  kitchens: {
    id: 'kitchens',
    label: 'Kitchens',
    shortLabel: 'Kitchen',
    accent: '#EA580C',
    bgTint: '#FFF7ED',
  },
  gardens: {
    id: 'gardens',
    label: 'Gardens',
    shortLabel: 'Garden',
    accent: '#16A34A',
    bgTint: '#F0FDF4',
  },
  animals: {
    id: 'animals',
    label: 'Animals',
    shortLabel: 'Animals',
    accent: '#B45309',
    bgTint: '#FFFBEB',
  },
  cartoons: {
    id: 'cartoons',
    label: 'Cartoon Characters',
    shortLabel: 'Cartoons',
    accent: '#DB2777',
    bgTint: '#FDF2F8',
  },
  'kids-toys': {
    id: 'kids-toys',
    label: 'Kids and Toys',
    shortLabel: 'Toys',
    accent: '#0891B2',
    bgTint: '#ECFEFF',
  },
  'food-fruits': {
    id: 'food-fruits',
    label: 'Food and Fruits',
    shortLabel: 'Food',
    accent: '#DC2626',
    bgTint: '#FEF2F2',
  },
  nature: {
    id: 'nature',
    label: 'Nature',
    shortLabel: 'Nature',
    accent: '#059669',
    bgTint: '#ECFDF5',
  },
  cities: {
    id: 'cities',
    label: 'Cities',
    shortLabel: 'City',
    accent: '#4F46E5',
    bgTint: '#EEF2FF',
  },
  beaches: {
    id: 'beaches',
    label: 'Beaches',
    shortLabel: 'Beach',
    accent: '#0284C7',
    bgTint: '#F0F9FF',
  },
  vehicles: {
    id: 'vehicles',
    label: 'Vehicles',
    shortLabel: 'Vehicles',
    accent: '#E11D48',
    bgTint: '#FFF1F2',
  },
  'shopping-stores': {
    id: 'shopping-stores',
    label: 'Shopping Stores',
    shortLabel: 'Shop',
    accent: '#9333EA',
    bgTint: '#FAF5FF',
  },
  'funny-pictures': {
    id: 'funny-pictures',
    label: 'Funny Pictures',
    shortLabel: 'Funny',
    accent: '#CA8A04',
    bgTint: '#FEFCE8',
  },
  cars: {
    id: 'cars',
    label: 'Cars & Racing',
    shortLabel: 'Cars',
    accent: '#DC2626',
    bgTint: '#FEF2F2',
    isNew: true,
  },
  birds: {
    id: 'birds',
    label: 'Birds & Sky',
    shortLabel: 'Birds',
    accent: '#0D9488',
    bgTint: '#F0FDFA',
    isNew: true,
  },
  homes: {
    id: 'homes',
    label: 'Homes & Cottages',
    shortLabel: 'Homes',
    accent: '#B45309',
    bgTint: '#FFFBEB',
    isNew: true,
  },
  dragons: {
    id: 'dragons',
    label: 'Dragons & Fantasy',
    shortLabel: 'Dragons',
    accent: '#7C3AED',
    bgTint: '#F5F3FF',
    isNew: true,
  },
};

export const FEATURED_NEW_CATEGORIES: PictureCategory[] = ['cars', 'birds', 'homes', 'dragons'];

export const ALL_CATEGORIES: PictureCategory[] = Object.keys(CATEGORY_META) as PictureCategory[];

const CATEGORY_TITLES: Record<PictureCategory, string[]> = {
  'living-rooms': [
    'Sunny Sofa Corner',
    'Cozy Reading Lounge',
    'Afternoon Tea Room',
    'Fireplace Retreat',
    'Sunday Movie Den',
    'Nordic Parlor',
    'Plant Lover Loft',
    'Grand Family Room',
  ],
  bedrooms: [
    'Morning Window Nook',
    'Starry Kids Room',
    'Pastel Dream Suite',
    'Bunk Bed Hideout',
    'Autumn Quilt Room',
    'Attic Skylight Bed',
    'Quiet Study Bedroom',
    'Moonlight Cabin Bed',
  ],
  kitchens: [
    'Pancake Breakfast',
    'Baker’s Counter',
    'Farmhouse Sink',
    'Espresso Morning',
    'Sunday Soup Pot',
    'Citrus Tile Kitchen',
    'Midnight Snack Bar',
    'Chef’s Bistro Table',
  ],
  gardens: [
    'Rose Trellis Yard',
    'Butterfly Meadow',
    'Backyard Greenhouse',
    'Sunflower Patch',
    'Zen Lily Pond',
    'Herb Planter Walk',
    'Spring Tulip Patio',
    'Secret Orchard Gate',
  ],
  animals: [
    'Playful Puppy Park',
    'Sleepy Kitten Basket',
    'Savannah Waterhole',
    'Penguin Ice Floe',
    'Forest Fox Clearing',
    'Duckling Pond Day',
    'Panda Bamboo Grove',
    'Bunny Clover Hill',
  ],
  cartoons: [
    'Happy Robot Lab',
    'Friendly Monster Tea',
    'Hero Cape Rooftop',
    'Alien Picnic Crater',
    'Magic Wizard Desk',
    'Pirate Map Deck',
    'Cloud Castle Parade',
    'Bouncy Blob Band',
  ],
  'kids-toys': [
    'Block Tower Corner',
    'Teddy Bear Picnic',
    'Toy Train Station',
    'Playroom Craft Box',
    'Rocket Ship Rug',
    'Dollhouse Balcony',
    'Wooden Car Track',
    'Ball Pit Surprise',
  ],
  'food-fruits': [
    'Tropical Fruit Bowl',
    'Berry Tart Table',
    'Farmers Market Crate',
    'Pizza Party Counter',
    'Summer Smoothie Bar',
    'Cupcake Display',
    'Orchard Harvest Tray',
    'Ice Cream Sundae',
  ],
  nature: [
    'Misty Pine Valley',
    'Waterfall Overlook',
    'Autumn Maple Trail',
    'Snowy Summit Camp',
    'Wildflower Ridge',
    'Twilight Lake Pier',
    'Golden Canyon View',
    'Mushroom Hollow',
  ],
  cities: [
    'Bakery Street Corner',
    'Harbor Clock Tower',
    'Bookshop Alley',
    'Tramway Square',
    'Rainbow Townhouse',
    'Evening Cafe Plaza',
    'Bridge Park Promenade',
    'Market Lantern Lane',
  ],
  beaches: [
    'Striped Umbrella Bay',
    'Sandcastle Shoreline',
    'Lighthouse Cove',
    'Surfboard Boardwalk',
    'Shell Collector Reef',
    'Sunset Palm Lagoon',
    'Sailboat Morning',
    'Tiki Juice Stand',
  ],
  vehicles: [
    'Vintage Camper Stop',
    'Busy Town Crossing',
    'Scooter Coffee Run',
    'Fire Truck Station',
    'Canal Boat Dock',
    'Harbor Tugboat Pier',
    'Mountain Road Trip',
    'Ice Cream Van Park',
  ],
  'shopping-stores': [
    'Corner Toy Shop',
    'Fresh Flower Stall',
    'Artisan Bread Shop',
    'Sunny Fruit Market',
    'Cozy Book Boutique',
    'Sweet Candy Window',
    'Pet Supply Corner',
    'Hat & Scarf Store',
  ],
  'funny-pictures': [
    'Cat Chef Disaster',
    'Dino Reading Glasses',
    'Skateboarding Pug',
    'Frog Guitar Concert',
    'Penguin Beach Lounger',
    'Bear in a Bathtub',
    'Llama Ice Cream Thief',
    'Robot Watering Fish',
    'Silly Crown Picnic',
    'Pirate Duck Parade',
    'Dancing Flamingo Show',
    'Dragon Tea Party',
  ],
  cars: [
    'Sunny Race Track',
    'Turbo Pit Stop',
    'City Police Patrol',
    'Desert Jeep Trail',
    'Formula Finish Line',
    'Speedway Trophy Lap',
    'Mountain Rally Road',
    'Harbor Cruiser Lane',
    'Neon Highway Dash',
    'Classic Garage Yard',
    'Grand Prix Podium',
    'Champion Circuit',
  ],
  birds: [
    'Tropical Parrot Perch',
    'Wise Owl Branch',
    'Flamingo Lagoon',
    'Royal Peacock Garden',
    'Toucan Rainforest',
    'Morning Robin Nest',
    'Bluebird Meadow',
    'Sunny Birdhouse Park',
    'Canopy Flock Party',
    'Golden Feather Ridge',
    'Sunrise Aviary',
    'Cloudtop Sanctuary',
  ],
  homes: [
    'Cozy Meadow Cottage',
    'Secret Treehouse',
    'Windmill Farmstead',
    'Storybook Castle',
    'Sunny Garden Villa',
    'Maple Cabin Retreat',
    'Rose Gate Farmhouse',
    'Riverbank Townhome',
    'Starlight Attic Home',
    'Forest Lodge Trail',
    'Hilltop Manor Yard',
    'Royal Courtyard',
  ],
  dragons: [
    'Baby Dragon Hatch',
    'Crystal Cave Nest',
    'Castle Guard Dragon',
    'Emerald Wing Valley',
    'Treasure Hoard Ridge',
    'Volcano Ember Peak',
    'Sky Island Drake',
    'Royal Crown Keep',
    'Starfire Lagoon',
    'Ancient Shield Hall',
    'Sapphire Scale Den',
    'Golden Dragon Realm',
  ],
};

export const DIFFICULTY_META: Record<
  Difficulty,
  {label: string; color: string; bg: string; diffCount: number; timeLimitSec: number; rewardCoins: number}
> = {
  easy: {
    label: 'Easy',
    color: '#15803D',
    bg: '#DCFCE7',
    diffCount: 5,
    timeLimitSec: 120,
    rewardCoins: 40,
  },
  medium: {
    label: 'Medium',
    color: '#B45309',
    bg: '#FEF3C7',
    diffCount: 6,
    timeLimitSec: 110,
    rewardCoins: 60,
  },
  hard: {
    label: 'Hard',
    color: '#C2410C',
    bg: '#FFEDD5',
    diffCount: 7,
    timeLimitSec: 100,
    rewardCoins: 85,
  },
  expert: {
    label: 'Expert',
    color: '#BE123C',
    bg: '#FFE4E6',
    diffCount: 7,
    timeLimitSec: 85,
    rewardCoins: 115,
  },
};

const BASE_CATEGORIES: PictureCategory[] = [
  'living-rooms',
  'bedrooms',
  'kitchens',
  'gardens',
  'animals',
  'cartoons',
  'kids-toys',
  'food-fruits',
  'nature',
  'cities',
  'beaches',
  'vehicles',
  'shopping-stores',
  'funny-pictures',
];

function buildLevels(): LevelConfig[] {
  const difficulties: Difficulty[] = ['easy', 'medium', 'hard', 'expert'];
  const levels: LevelConfig[] = [];
  let id = 1;

  // Original 112 stages (IDs 1..112 preserved for existing saved progress)
  for (let dIdx = 0; dIdx < difficulties.length; dIdx++) {
    const difficulty = difficulties[dIdx];
    const dMeta = DIFFICULTY_META[difficulty];

    for (let round = 0; round < 2; round++) {
      for (let cIdx = 0; cIdx < BASE_CATEGORIES.length; cIdx++) {
        const category = BASE_CATEGORIES[cIdx];
        const titleIndex = dIdx * 2 + round;
        const title = CATEGORY_TITLES[category][titleIndex] ?? `${CATEGORY_META[category].shortLabel} #${id}`;
        const seed = hashString(`spot-it-v1:${difficulty}:${category}:${round}:${id}`);
        levels.push({
          id,
          title,
          category,
          difficulty,
          seed,
          diffCount: dMeta.diffCount,
          timeLimitSec: dMeta.timeLimitSec,
          paletteIndex: (dIdx * 3 + round * 5 + cIdx) % 8,
          rewardCoins: dMeta.rewardCoins,
        });
        id++;
      }
    }
  }

  // Expansion Pack Part 1: 48 brand-new dedicated stages for Cars, Birds, Homes & Dragons (IDs 113..160)
  for (let dIdx = 0; dIdx < difficulties.length; dIdx++) {
    const difficulty = difficulties[dIdx];
    const dMeta = DIFFICULTY_META[difficulty];

    for (let round = 0; round < 3; round++) {
      for (let cIdx = 0; cIdx < FEATURED_NEW_CATEGORIES.length; cIdx++) {
        const category = FEATURED_NEW_CATEGORIES[cIdx];
        const titleIndex = dIdx * 3 + round;
        const title =
          CATEGORY_TITLES[category][titleIndex] ?? `${CATEGORY_META[category].shortLabel} Stage ${titleIndex + 1}`;
        const seed = hashString(`spot-it-v2-new:${difficulty}:${category}:${round}:${id}`);
        // First 2 Easy stages of each new theme are immediately unlocked for instant play!
        const isStarterOpen = dIdx === 0 && round < 2;
        levels.push({
          id,
          title,
          category,
          difficulty,
          seed,
          diffCount: dMeta.diffCount,
          timeLimitSec: dMeta.timeLimitSec,
          paletteIndex: (dIdx * 2 + round * 3 + cIdx * 2) % 8,
          rewardCoins: dMeta.rewardCoins + 10,
          isStarterOpen,
        });
        id++;
      }
    }
  }

  // Expansion Pack Part 2: 56 extra stages across original 14 categories (IDs 161..216)
  for (let dIdx = 0; dIdx < difficulties.length; dIdx++) {
    const difficulty = difficulties[dIdx];
    const dMeta = DIFFICULTY_META[difficulty];

    for (let cIdx = 0; cIdx < BASE_CATEGORIES.length; cIdx++) {
      const category = BASE_CATEGORIES[cIdx];
      const pool = CATEGORY_TITLES[category];
      const title =
        pool[8 + dIdx] ?? `${pool[(dIdx * 2 + cIdx) % pool.length]} II`;
      const seed = hashString(`spot-it-v2-extra:${difficulty}:${category}:${id}`);
      levels.push({
        id,
        title,
        category,
        difficulty,
        seed,
        diffCount: dMeta.diffCount,
        timeLimitSec: dMeta.timeLimitSec,
        paletteIndex: (dIdx * 5 + cIdx + 2) % 8,
        rewardCoins: dMeta.rewardCoins + 15,
      });
      id++;
    }
  }

  return levels;
}

export const ALL_LEVELS: LevelConfig[] = buildLevels();

export const TOTAL_LEVELS = ALL_LEVELS.length; // 216 playable stages

export function getLevelById(id: number): LevelConfig | undefined {
  return ALL_LEVELS.find((lvl) => lvl.id === id);
}

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDailyChallengeLevel(dateKey = getTodayKey()): LevelConfig {
  const seed = hashString(`spot-it-daily:${dateKey}`);
  const catIdx = seed % ALL_CATEGORIES.length;
  const category = ALL_CATEGORIES[catIdx];
  const titles = CATEGORY_TITLES[category];
  const baseTitle = titles[(seed >>> 4) % titles.length];

  return {
    id: 9000 + (seed % 900),
    title: `Daily: ${baseTitle}`,
    category,
    difficulty: 'hard',
    seed,
    diffCount: 7,
    timeLimitSec: 105,
    paletteIndex: (seed >>> 8) % 8,
    rewardCoins: 150,
    isDaily: true,
    dailyDate: dateKey,
  };
}
