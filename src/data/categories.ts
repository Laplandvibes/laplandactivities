import { Zap, Dog, Moon, Mountain, Heart, Utensils, Sun, Shield, Fish } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { HERO, MKT } from './images';

export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  image: string;
}

export const categories: Category[] = [
  {
    slug: 'adventure',
    name: 'Adventure',
    description: 'Snowmobile safaris, ice karting, ice climbing, river rafting, and survival courses. Get your adrenaline pumping in the Arctic wilderness.',
    // 🔴 Ikoni oli Bike, mutta kategoriassa EI OLE yhtaan pyorailyaktiviteettia:
    // 14 aktiviteettia, joista 13 talvea ja 1 koskenlasku (mitattu 21.9.2026).
    // Pyora lupasi jotain mita sivulla ei ole. Zap = adrenaliini, jota kuvaus lupaa.
    icon: Zap,
    color: 'bg-orange/10 text-orange border-orange/20',
    image: MKT.huskySnowmobile,  // husky + snowmobile aurora scene, no text
  },
  {
    slug: 'animals',
    name: 'Animal Experiences',
    description: 'Husky dog sledding, reindeer farm visits, wild bear watching, and polar bears at Ranua Zoo. Meet the incredible animals of the Arctic.',
    icon: Dog,
    color: 'bg-cyan/10 text-cyan border-cyan/20',
    image: HERO.reindeerSunset,  // reindeer herd, golden sunset — on-theme animal (was generic aurora PNG)
  },
  {
    slug: 'northern-lights',
    name: 'Northern Lights',
    description: 'Guided aurora hunts, photography tours, snowmobile aurora chases, and snowshoe expeditions under the dancing lights.',
    icon: Moon,
    color: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    image: HERO.auroraLake,  // aurora over frozen lake, no text
  },
  {
    slug: 'winter-sports',
    name: 'Winter Sports',
    description: 'Downhill, cross-country, snowboarding, fat biking, snowshoeing and ice skating. Lifts run at Ounasvaara, Levi, Ylläs, Ruka, Pyhä and Suomu.',
    icon: Mountain,
    color: 'bg-cyan/10 text-cyan border-cyan/20',
    image: HERO.snowyForest,  // snowy forest sunlight, no text
  },
  {
    slug: 'wellness',
    name: 'Wellness & Sauna',
    description: 'Smoke saunas, ice swimming, Arctic floating and spa treatments in Lapland. See where you can take a sauna and an icy dip, and how to book.',
    icon: Heart,
    color: 'bg-pink/10 text-pink border-pink/20',
    image: MKT.igluCouple,  // glass igloo + couple under aurora, no text
  },
  {
    slug: 'culture',
    name: 'Culture & Heritage',
    description: 'Sámi museums, Santa Claus Village, ice hotels, gold panning, amethyst mines, and the fascinating heritage of the Arctic.',
    icon: Shield,
    color: 'bg-orange/10 text-orange border-orange/20',
    image: HERO.santaClaus,  // Santa with children, no text
  },
  {
    slug: 'summer',
    name: 'Summer Adventures',
    description: 'Midnight sun hiking, kayaking, river rafting, mountain biking, fishing, berry picking, and golf under the endless Arctic daylight.',
    icon: Sun,
    color: 'bg-orange/10 text-orange border-orange/20',
    image: HERO.midnightSun,  // midnight-sun summer hike (was a winter aurora PNG)
  },
  {
    slug: 'food',
    name: 'Food & Drink',
    description: 'Dinner by an open fire in a kota, guided berry and mushroom foraging, and whitefish from the Kukkolankoski rapids. Food experiences in Lapland by season.',
    icon: Utensils,
    color: 'bg-pink/10 text-pink border-pink/20',
    image: MKT.campfireTripod,  // campfire cooking with tripod, no text
  },
  {
    slug: 'fishing',
    name: 'Fishing & Ice Fishing',
    description: 'Free ice fishing on frozen lakes, licensed salmon rivers like the Tornio, and king crab safaris across the Norwegian border. Fish stocks come first, so know the rules and release the fish the river needs.',
    icon: Fish,
    color: 'bg-cyan/10 text-cyan border-cyan/20',
    image: HERO.salmonFishing,
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find(c => c.slug === slug);
}
