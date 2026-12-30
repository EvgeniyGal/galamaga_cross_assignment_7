import {NavigatorScreenParams} from '@react-navigation/native';
import {SCREENS} from '../constants/screens';

/** Параметри екрана деталей: recipeId обов’язковий для коректного показу. */
export type RecipeDetailsParams = {
  recipeId?: string;
  portions?: number;
};

export type HomeStackParamList = {
  [SCREENS.HOME]:
    | {
        category?: string;
        maxCalories?: number;
      }
    | undefined;
  [SCREENS.RECIPE_DETAILS]: RecipeDetailsParams | undefined;
};

export type SearchStackParamList = {
  [SCREENS.SEARCH]: undefined;
  [SCREENS.RECIPE_DETAILS]: RecipeDetailsParams | undefined;
};

export type AiStackParamList = {
  [SCREENS.AI]: undefined;
  [SCREENS.RECIPE_DETAILS]: RecipeDetailsParams | undefined;
};

export type SavedStackParamList = {
  [SCREENS.SAVED]: undefined;
  [SCREENS.RECIPE_DETAILS]: RecipeDetailsParams | undefined;
};

export type CartStackParamList = {
  [SCREENS.CART]:
    | {
        recipeId?: string;
        portions?: number;
      }
    | undefined;
};

export type TabParamList = {
  [SCREENS.HOME_STACK]: NavigatorScreenParams<HomeStackParamList>;
  [SCREENS.SEARCH_STACK]: NavigatorScreenParams<SearchStackParamList>;
  [SCREENS.AI_STACK]: NavigatorScreenParams<AiStackParamList>;
  [SCREENS.SAVED_STACK]: NavigatorScreenParams<SavedStackParamList>;
  [SCREENS.CART_STACK]: NavigatorScreenParams<CartStackParamList>;
};

export type ProfileTabParamList = {
  [SCREENS.ORDER_HISTORY]: undefined;
  [SCREENS.SETTINGS]: undefined;
};

export type ProfileStackParamList = {
  [SCREENS.PROFILE_TABS]: NavigatorScreenParams<ProfileTabParamList> | undefined;
  [SCREENS.RECIPE_DETAILS]: RecipeDetailsParams | undefined;
};

export type DrawerParamList = {
  [SCREENS.MAIN]: NavigatorScreenParams<TabParamList> | undefined;
  [SCREENS.PROFILE]: NavigatorScreenParams<ProfileStackParamList> | undefined;
  [SCREENS.FILTERS]: undefined;
  [SCREENS.HELP]: undefined;
  [SCREENS.CONTACTS]: undefined;
};
