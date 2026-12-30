import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {SCREENS} from '../constants/screens';
import {useTheme} from '../context/ThemeContext';
import {AiChefScreen} from '../screens/AiChefScreen';
import {CartScreen} from '../screens/CartScreen';
import {HomeScreen} from '../screens/HomeScreen';
import {RecipeDetailsScreen} from '../screens/RecipeDetailsScreen';
import {SavedScreen} from '../screens/SavedScreen';
import {SearchScreen} from '../screens/SearchScreen';
import {
  AiStackParamList,
  CartStackParamList,
  HomeStackParamList,
  ProfileStackParamList,
  SavedStackParamList,
  SearchStackParamList,
} from '../types/navigation';
import {
  AiHeaderTitle,
  CartHeaderTitle,
  HeaderLeftMenu,
  HomeHeaderTitle,
  ProfileHeaderTitle,
  recipeDetailsOptions,
  SavedHeaderTitle,
  SearchHeaderTitle,
} from './headers';
import {createStackScreenOptions} from './navigationTheme';
import {ProfileTabNavigator} from './ProfileTabNavigator';

const HomeStack = createStackNavigator<HomeStackParamList>();
const SearchStack = createStackNavigator<SearchStackParamList>();
const AiStack = createStackNavigator<AiStackParamList>();
const SavedStack = createStackNavigator<SavedStackParamList>();
const CartStack = createStackNavigator<CartStackParamList>();
const ProfileStack = createStackNavigator<ProfileStackParamList>();

/** Лінійний стек головної: список рецептів → деталі з recipeId. */
export function HomeStackNavigator() {
  const {colors} = useTheme();

  return (
    <HomeStack.Navigator screenOptions={createStackScreenOptions(colors)}>
      <HomeStack.Screen
        name={SCREENS.HOME}
        component={HomeScreen}
        options={{
          headerTitle: HomeHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
      <HomeStack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={recipeDetailsOptions}
      />
    </HomeStack.Navigator>
  );
}

export function SearchStackNavigator() {
  const {colors} = useTheme();

  return (
    <SearchStack.Navigator screenOptions={createStackScreenOptions(colors)}>
      <SearchStack.Screen
        name={SCREENS.SEARCH}
        component={SearchScreen}
        options={{
          headerTitle: SearchHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
      <SearchStack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={recipeDetailsOptions}
      />
    </SearchStack.Navigator>
  );
}

export function AiStackNavigator() {
  const {colors} = useTheme();

  return (
    <AiStack.Navigator screenOptions={createStackScreenOptions(colors)}>
      <AiStack.Screen
        name={SCREENS.AI}
        component={AiChefScreen}
        options={{
          headerTitle: AiHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
      <AiStack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={recipeDetailsOptions}
      />
    </AiStack.Navigator>
  );
}

export function SavedStackNavigator() {
  const {colors} = useTheme();

  return (
    <SavedStack.Navigator screenOptions={createStackScreenOptions(colors)}>
      <SavedStack.Screen
        name={SCREENS.SAVED}
        component={SavedScreen}
        options={{
          headerTitle: SavedHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
      <SavedStack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={recipeDetailsOptions}
      />
    </SavedStack.Navigator>
  );
}

export function CartStackNavigator() {
  const {colors} = useTheme();

  return (
    <CartStack.Navigator screenOptions={createStackScreenOptions(colors)}>
      <CartStack.Screen
        name={SCREENS.CART}
        component={CartScreen}
        options={{
          headerTitle: CartHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
    </CartStack.Navigator>
  );
}

/** Стек профілю: вкладки історії/налаштувань і перехід до деталей замовлення. */
export function ProfileStackNavigator() {
  const {colors} = useTheme();

  return (
    <ProfileStack.Navigator screenOptions={createStackScreenOptions(colors)}>
      <ProfileStack.Screen
        name={SCREENS.PROFILE_TABS}
        component={ProfileTabNavigator}
        options={{
          headerTitle: ProfileHeaderTitle,
          headerLeft: HeaderLeftMenu,
        }}
      />
      <ProfileStack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={recipeDetailsOptions}
      />
    </ProfileStack.Navigator>
  );
}
