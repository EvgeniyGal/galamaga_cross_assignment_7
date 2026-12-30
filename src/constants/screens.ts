/**
 * Константи назв екранів і навігаторів.
 * Їх використовують і навігатори, і виклики navigation.navigate(),
 * щоб уникнути розбіжностей у рядкових літералах.
 */
export const SCREENS = {
  // Drawer
  MAIN: 'Main',
  PROFILE: 'Profile',
  FILTERS: 'Filters',
  HELP: 'Help',
  CONTACTS: 'Contacts',

  // Tabs
  HOME_STACK: 'HomeStack',
  SEARCH_STACK: 'SearchStack',
  AI_STACK: 'AiStack',
  SAVED_STACK: 'SavedStack',
  CART_STACK: 'CartStack',
  PROFILE_TABS: 'ProfileTabs',

  // Stack screens
  HOME: 'Home',
  SEARCH: 'Search',
  AI: 'AiChef',
  SAVED: 'Saved',
  CART: 'Cart',
  RECIPE_DETAILS: 'RecipeDetails',

  // Profile tabs
  ORDER_HISTORY: 'OrderHistory',
  SETTINGS: 'Settings',
} as const;

export type ScreenName = (typeof SCREENS)[keyof typeof SCREENS];
