export type ThemeId =
  | 'midnight-gold'
  | 'obsidian-cyan'
  | 'forest-emerald'
  | 'crimson-amber'
  | 'amethyst-frost'
  | 'daylight-ivory';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  mode: 'dark' | 'light';
  description: string;
  preview: {
    bg: string;
    surface: string;
    text: string;
    accent: string;
  };
  chart: {
    axis: string;
    tooltipBg: string;
    tooltipBorder: string;
    tooltipLabel: string;
    grid: string;
  };
}

export const THEME_STORAGE_KEY = 'rankwise_theme';
export const DEFAULT_THEME: ThemeId = 'midnight-gold';

export const THEMES: ThemeOption[] = [
  {
    id: 'midnight-gold',
    name: 'Midnight Gold',
    mode: 'dark',
    description: 'Deep navy canvas with light yellow text',
    preview: {
      bg: '#060813',
      surface: '#11162b',
      text: '#fef08a',
      accent: '#6366f1',
    },
    chart: {
      axis: '#e5d68a',
      tooltipBg: '#0b0f19',
      tooltipBorder: 'rgba(255, 255, 255, 0.12)',
      tooltipLabel: '#fef9c3',
      grid: 'rgba(255, 255, 255, 0.06)',
    },
  },
  {
    id: 'obsidian-cyan',
    name: 'Obsidian Cyan',
    mode: 'dark',
    description: 'Ocean charcoal with ice-white type & cyan',
    preview: {
      bg: '#050b12',
      surface: '#0d1a26',
      text: '#e0f2fe',
      accent: '#06b6d4',
    },
    chart: {
      axis: '#7dd3fc',
      tooltipBg: '#08121c',
      tooltipBorder: 'rgba(56, 189, 248, 0.2)',
      tooltipLabel: '#f0f9ff',
      grid: 'rgba(186, 230, 253, 0.08)',
    },
  },
  {
    id: 'forest-emerald',
    name: 'Emerald Nocturne',
    mode: 'dark',
    description: 'Deep pine slate with soft mint typography',
    preview: {
      bg: '#040d0a',
      surface: '#0b1f18',
      text: '#bbf7d0',
      accent: '#10b981',
    },
    chart: {
      axis: '#6ee7b7',
      tooltipBg: '#071410',
      tooltipBorder: 'rgba(16, 185, 129, 0.22)',
      tooltipLabel: '#ecfdf5',
      grid: 'rgba(167, 243, 208, 0.08)',
    },
  },
  {
    id: 'crimson-amber',
    name: 'Volcanic Ember',
    mode: 'dark',
    description: 'Smoked espresso with warm champagne & amber',
    preview: {
      bg: '#0f0907',
      surface: '#1f1310',
      text: '#fed7aa',
      accent: '#f97316',
    },
    chart: {
      axis: '#fdba74',
      tooltipBg: '#160d0b',
      tooltipBorder: 'rgba(249, 115, 22, 0.22)',
      tooltipLabel: '#fff7ed',
      grid: 'rgba(254, 215, 170, 0.08)',
    },
  },
  {
    id: 'amethyst-frost',
    name: 'Royal Amethyst',
    mode: 'dark',
    description: 'Deep plum indigo with lavender pearl text',
    preview: {
      bg: '#0a0612',
      surface: '#18102b',
      text: '#e9d5ff',
      accent: '#a855f7',
    },
    chart: {
      axis: '#d8b4fe',
      tooltipBg: '#110a1e',
      tooltipBorder: 'rgba(168, 85, 247, 0.22)',
      tooltipLabel: '#faf5ff',
      grid: 'rgba(233, 213, 255, 0.08)',
    },
  },
  {
    id: 'daylight-ivory',
    name: 'Daylight Editorial',
    mode: 'light',
    description: 'Warm porcelain canvas with crisp slate ink',
    preview: {
      bg: '#f7f5f0',
      surface: '#ffffff',
      text: '#111827',
      accent: '#4338ca',
    },
    chart: {
      axis: '#475569',
      tooltipBg: '#ffffff',
      tooltipBorder: 'rgba(15, 23, 42, 0.14)',
      tooltipLabel: '#0f172a',
      grid: 'rgba(15, 23, 42, 0.08)',
    },
  },
];

export function isValidThemeId(value: string | null): value is ThemeId {
  return THEMES.some((t) => t.id === value);
}

export function getStoredTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidThemeId(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted frames
  }
  return DEFAULT_THEME;
}

export function applyTheme(themeId: ThemeId): void {
  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];
  document.documentElement.setAttribute('data-theme', theme.id);
  document.documentElement.style.colorScheme = theme.mode;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme.id);
  } catch {
    // Ignore storage write errors
  }
}

export function getThemeOption(themeId: ThemeId): ThemeOption {
  return THEMES.find((t) => t.id === themeId) ?? THEMES[0];
}
