import type { ModuleBadge, RewardItem, ShopOutfitItem } from '../types/curriculum';
import type { AvatarHat } from '../types/state';

export const MODULE_BADGES: Record<string, ModuleBadge> = {
  "m0": {
    "icon": "💻",
    "name": "Windows-Profi",
    "desc": "Explorer, Ordner & Word sicher im Griff"
  },
  "m1": {
    "icon": "🔍",
    "name": "Fakten-Detektiv",
    "desc": "Werbung, Fake News & Bildrechte gemeistert"
  },
  "m2": {
    "icon": "🎬",
    "name": "Film-Regisseur",
    "desc": "Perspektiven, Pixel & eigener Lernfilm"
  },
  "m3": {
    "icon": "🛡️",
    "name": "Netz-Wächter",
    "desc": "Daten-Ampel, Passwort-Tresor & Netiquette"
  },
  "m4": {
    "icon": "🤖",
    "name": "Scratch-Erfinder",
    "desc": "Algorithmen, Schleifen & eigenes Spiel"
  },
  "m5": {
    "icon": "📊",
    "name": "Daten-Checker",
    "desc": "Excel-Diagramm & digitales Jahresprodukt"
  },
  "m6": {
    "icon": "✨",
    "name": "KI-Durchblicker",
    "desc": "KI-Halluzinationen & Prompts sicher meistern"
  }
};

export const SHOP_OUTFITS: ShopOutfitItem[] = [
  {
    "id": "acc_glasses",
    "icon": "🕶️",
    "name": "Coole Sonnenbrille",
    "cost": 40,
    "desc": "Nathin trägt eine Sonnenbrille!"
  },
  {
    "id": "acc_headphones",
    "icon": "🎧",
    "name": "Profi-Kopfhörer",
    "cost": 60,
    "desc": "Nathin hört Musik beim Coden!"
  },
  {
    "id": "acc_grad",
    "icon": "🎓",
    "name": "Forscher-Hut",
    "cost": 80,
    "desc": "Für echte Medien-Profis!"
  },
  {
    "id": "acc_crown",
    "icon": "👑",
    "name": "M&I-Krone",
    "cost": 120,
    "desc": "König/in der Informatik!"
  },
  {
    "id": "acc_rocket",
    "icon": "🚀",
    "name": "Weltraum-Helm",
    "cost": 150,
    "desc": "Bereit für die 6. Klasse!"
  }
];

export const DEFAULT_REWARDS: RewardItem[] = [
  {
    "id": "rew_scratch",
    "icon": "🎮",
    "name": "10 Min. freies Scratch-Projekt",
    "cost": 80,
    "desc": "Nach erledigter Etappe frei weiterbauen"
  },
  {
    "id": "rew_copilot",
    "icon": "🤝",
    "name": "Hilfs-Experte / Co-Pilot",
    "cost": 100,
    "desc": "Du darfst anderen Kindern am PC helfen"
  },
  {
    "id": "rew_diploma",
    "icon": "📜",
    "name": "M&I-Diplom (ausdrucken)",
    "cost": 150,
    "desc": "Persönliches Diplom von Herrn Elsässer"
  }
];

export const AVATAR_SKINS = ['#fde2c4', '#f5cba7', '#e59866', '#c68642', '#8d5524'];
export const AVATAR_SHIRTS = ['#4f46e5', '#10b981', '#ef4444', '#f59e0b', '#ec4899', '#0ea5e9'];
export const AVATAR_PANTS = ['#1e293b', '#1e3a8a', '#065f46', '#4c1d95'];
export const AVATAR_HATS: { id: AvatarHat; label: string }[] = [
  { id: 'cap', label: '🧢 M&I-Cap' },
  { id: 'headphones', label: '🎧 Kopfhörer' },
  { id: 'visor', label: '🕶️ Gamer-Visier' },
  { id: 'crown', label: '👑 Meister-Krone' },
  { id: 'grad', label: '🎓 Forscher-Hut' },
  { id: 'rocket', label: '🚀 Weltraum-Helm' },
  { id: 'none', label: '🙂 Ohne Hut' }
];
