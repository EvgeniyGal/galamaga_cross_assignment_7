import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {useTheme} from '../context/ThemeContext';
import {DrawerNavigator} from './DrawerNavigator';
import {createNavigationTheme} from './navigationTheme';

/** Кореневий контейнер навігації застосунку. */
export function RootNavigator() {
  const {colors, isDark} = useTheme();

  return (
    <NavigationContainer theme={createNavigationTheme(colors, isDark)}>
      <DrawerNavigator />
    </NavigationContainer>
  );
}
