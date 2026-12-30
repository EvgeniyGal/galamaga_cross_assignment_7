import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import {SCREENS} from '../constants/screens';
import {useTheme} from '../context/ThemeContext';
import {OrderHistoryScreen} from '../screens/OrderHistoryScreen';
import {SettingsScreen} from '../screens/SettingsScreen';
import {ProfileTabParamList} from '../types/navigation';

const Tab = createBottomTabNavigator<ProfileTabParamList>();

function HistoryTabIcon({color, size}: {color: string; size: number}) {
  return <Icon name="receipt-outline" size={size} color={color} />;
}

function SettingsTabIcon({color, size}: {color: string; size: number}) {
  return <Icon name="settings-outline" size={size} color={color} />;
}

/** Вкладки профілю: історія замовлень і налаштування. */
export function ProfileTabNavigator() {
  const {colors} = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
      }}>
      <Tab.Screen
        name={SCREENS.ORDER_HISTORY}
        component={OrderHistoryScreen}
        options={{
          title: 'Історія',
          tabBarIcon: HistoryTabIcon,
        }}
      />
      <Tab.Screen
        name={SCREENS.SETTINGS}
        component={SettingsScreen}
        options={{
          title: 'Налаштування',
          tabBarIcon: SettingsTabIcon,
        }}
      />
    </Tab.Navigator>
  );
}
