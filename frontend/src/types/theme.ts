export type ThemeId =
  | "warm-bistro"
  | "mediterranean-olive"
  | "crimson-steakhouse"
  | "coastal-teal"
  | "midnight-lounge";

export interface ThemePalette {
  id: ThemeId;
  name: string;
  description: string;
  isDark: boolean;
  swatches: [string, string, string]; // [background, surface/text, accent]
}

export const THEME_PALETTES: ThemePalette[] = [
  {
    id: "warm-bistro",
    name: "Warm Bistro",
    description: "Crisp alabaster & saffron amber",
    isDark: false,
    swatches: ["#f8fafc", "#0f172a", "#d97706"],
  },
  {
    id: "mediterranean-olive",
    name: "Mediterranean Olive",
    description: "Warm linen & Tuscan olive green",
    isDark: false,
    swatches: ["#faf9f5", "#1c1917", "#4d7c0f"],
  },
  {
    id: "crimson-steakhouse",
    name: "Crimson Steakhouse",
    description: "Soft ivory & rich burgundy",
    isDark: false,
    swatches: ["#fdfbfa", "#18181b", "#be123c"],
  },
  {
    id: "coastal-teal",
    name: "Coastal Teal",
    description: "Cool sea-mist & deep ocean teal",
    isDark: false,
    swatches: ["#f4f8fa", "#0f172a", "#0d9488"],
  },
  {
    id: "midnight-lounge",
    name: "Midnight Lounge",
    description: "Dark obsidian & luminous gold",
    isDark: true,
    swatches: ["#0b0f19", "#1e293b", "#f59e0b"],
  },
];
