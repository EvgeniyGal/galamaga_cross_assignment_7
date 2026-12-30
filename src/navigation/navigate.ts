import {SCREENS} from '../constants/screens';

type Nav = {
  navigate: (name: string, params?: object) => void;
};

/** Перехід на вкладку AI-Шеф з будь-якого вкладеного екрана. */
export function navigateToAiTab(navigation: Nav) {
  navigation.navigate(SCREENS.MAIN, {
    screen: SCREENS.AI_STACK,
  });
}

/** Перехід на вкладку пошуку. */
export function navigateToSearchTab(navigation: Nav) {
  navigation.navigate(SCREENS.MAIN, {
    screen: SCREENS.SEARCH_STACK,
  });
}

/** Відкриває кошик і передає recipeId та кількість порцій. */
export function navigateToCart(
  navigation: Nav,
  params?: {recipeId?: string; portions?: number},
) {
  navigation.navigate(SCREENS.MAIN, {
    screen: SCREENS.CART_STACK,
    params: {
      screen: SCREENS.CART,
      params,
    },
  });
}

/** Повертає на головну з параметрами фільтрів із Drawer. */
export function navigateToHomeWithFilters(
  navigation: Nav,
  params: {category?: string; maxCalories?: number},
) {
  navigation.navigate(SCREENS.MAIN, {
    screen: SCREENS.HOME_STACK,
    params: {
      screen: SCREENS.HOME,
      params,
    },
  });
}
