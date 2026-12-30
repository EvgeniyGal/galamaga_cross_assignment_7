import {DefaultTheme, Theme} from '@react-navigation/native';
import {ThemeColors, colors as lightColors} from '../theme/colors';
import {typography} from '../theme/typography';

/** Тема NavigationContainer у кольорах поточної палітри. */
export function createNavigationTheme(
  colors: ThemeColors,
  isDark: boolean,
): Theme {
  return {
    ...DefaultTheme,
    dark: isDark,
    colors: {
      ...DefaultTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      notification: colors.honey,
    },
  };
}

/** Спільні стилі заголовків Stack / Drawer під активну тему. */
export function createStackScreenOptions(colors: ThemeColors) {
  return {
    headerStyle: {
      backgroundColor: colors.background,
    },
    headerTintColor: colors.primary,
    headerTitleStyle: {
      ...typography.h2,
      color: colors.text,
    },
    headerShadowVisible: false,
    headerBackTitle: 'Назад',
    cardStyle: {
      backgroundColor: colors.background,
    },
  };
}

/** Запасні світлі значення, якщо навігація ще не отримала контекст. */
export const navigationTheme = createNavigationTheme(lightColors, false);
export const stackScreenOptions = createStackScreenOptions(lightColors);
