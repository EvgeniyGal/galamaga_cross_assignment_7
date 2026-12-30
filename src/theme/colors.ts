/** Назви тем, щоб не порівнювати «магічні» рядки light/dark у компонентах. */
export const THEME_LIGHT = 'light';
export const THEME_DARK = 'dark';

export type ThemeName = typeof THEME_LIGHT | typeof THEME_DARK;

/** Світла палітра СмакAI — основний вигляд макета. */
export const lightColors = {
  primary: '#E05A2B',
  primarySoft: '#FDE8E0',
  honey: '#F59E0B',
  honeySoft: '#FFF3E6',
  success: '#2E7D52',
  successSoft: '#E5F4EC',
  background: '#FFFBF7',
  surface: '#FFFFFF',
  text: '#2B211A',
  textMuted: '#7A6A60',
  border: '#F0E6DC',
  chip: '#F6EEE6',
  white: '#FFFFFF',
  tabInactive: '#9A8B82',
  overlay: 'rgba(43, 33, 26, 0.45)',
  shadow: '#2B211A',
} as const;

/** Темна палітра з тими самими семантичними ключами, що й світла. */
export const darkColors = {
  primary: '#F0784A',
  primarySoft: '#3A241C',
  honey: '#F5B942',
  honeySoft: '#3A2C18',
  success: '#4CAF78',
  successSoft: '#1C3328',
  background: '#1A1410',
  surface: '#261E19',
  text: '#F6EDE6',
  textMuted: '#B7A89E',
  border: '#3A2E27',
  chip: '#322820',
  white: '#FFFFFF',
  tabInactive: '#8D7F76',
  overlay: 'rgba(0, 0, 0, 0.55)',
  shadow: '#000000',
} as const;

export type ThemeColors = Record<keyof typeof lightColors, string>;

/** Відповідність назви теми конкретній палітрі. */
export const themePalettes: Record<ThemeName, ThemeColors> = {
  [THEME_LIGHT]: lightColors,
  [THEME_DARK]: darkColors,
};

/** Світлі кольори лишаються як запасний варіант для статичних стилів. */
export const colors = lightColors;
