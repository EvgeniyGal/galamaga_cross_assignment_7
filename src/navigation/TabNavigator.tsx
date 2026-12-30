import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {TabBar} from '../components/TabBar';
import {SCREENS} from '../constants/screens';
import {TabParamList} from '../types/navigation';
import {
  AiStackNavigator,
  CartStackNavigator,
  HomeStackNavigator,
  SavedStackNavigator,
  SearchStackNavigator,
} from './StackNavigator';

const Tab = createBottomTabNavigator<TabParamList>();

function renderTabBar(props: BottomTabBarProps) {
  return <TabBar {...props} />;
}

/**
 * Нижні вкладки основних розділів.
 * Кожна вкладка містить власний Stack, щоб деталі рецепта
 * відкривалися поверх поточного розділу зі збереженням історії «Назад».
 */
export function TabNavigator() {
  return (
    <Tab.Navigator
      tabBar={renderTabBar}
      screenOptions={{
        headerShown: false,
      }}>
      <Tab.Screen name={SCREENS.HOME_STACK} component={HomeStackNavigator} />
      <Tab.Screen name={SCREENS.SEARCH_STACK} component={SearchStackNavigator} />
      <Tab.Screen name={SCREENS.AI_STACK} component={AiStackNavigator} />
      <Tab.Screen name={SCREENS.SAVED_STACK} component={SavedStackNavigator} />
      <Tab.Screen name={SCREENS.CART_STACK} component={CartStackNavigator} />
    </Tab.Navigator>
  );
}
