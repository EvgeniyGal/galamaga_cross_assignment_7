import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {getFocusedRouteNameFromRoute} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import {SCREENS} from '../constants/screens';
import {useTheme} from '../context/ThemeContext';
import {sizes} from '../theme/spacing';
import {typography} from '../theme/typography';

const TAB_META: Record<string, {label: string; icon: string; iconActive: string}> = {
  [SCREENS.HOME_STACK]: {label: 'Головна', icon: 'home-outline', iconActive: 'home'},
  [SCREENS.SEARCH_STACK]: {label: 'Пошук', icon: 'search-outline', iconActive: 'search'},
  [SCREENS.AI_STACK]: {label: 'AI-Шеф', icon: 'flash-outline', iconActive: 'flash'},
  [SCREENS.SAVED_STACK]: {label: 'Збережені', icon: 'heart-outline', iconActive: 'heart'},
  [SCREENS.CART_STACK]: {label: 'Кошик', icon: 'cart-outline', iconActive: 'cart'},
};

const TAB_ICON_SIZE = 20;

/** Кастомний tab bar у стилі макета; ховається на екрані деталей рецепта. */
export function TabBar({state, descriptors, navigation}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const {colors} = useTheme();
  const focusedRoute = state.routes[state.index];
  const nestedName = getFocusedRouteNameFromRoute(focusedRoute);

  if (nestedName === SCREENS.RECIPE_DETAILS) {
    return null;
  }

  return (
    <View
      style={[
        styles.bar,
        {
          paddingBottom: insets.bottom,
          height: sizes.tabBar + insets.bottom,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
      ]}>
      {state.routes.map((route, index) => {
        const meta = TAB_META[route.name];
        const isActive = state.index === index;
        const {options} = descriptors[route.key];

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isActive && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={styles.item}
            accessibilityRole="button"
            accessibilityState={{selected: isActive}}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? meta?.label}>
            <Icon
              name={isActive ? meta.iconActive : meta.icon}
              size={TAB_ICON_SIZE}
              color={isActive ? colors.primary : colors.tabInactive}
            />
            <Text
              style={[
                styles.label,
                {color: isActive ? colors.primary : colors.tabInactive},
              ]}>
              {meta.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: sizes.tabBar,
    borderTopWidth: 1,
    flexDirection: 'row',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: sizes.minTap,
    gap: 2,
  },
  label: {
    ...typography.tab,
  },
});
