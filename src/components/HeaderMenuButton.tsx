import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {DrawerActions, useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useTheme} from '../context/ThemeContext';
import {sizes} from '../theme/spacing';

const MENU_ICON_SIZE = 24;

/** Кнопка «бургер», що відкриває Drawer з вкладених Stack / Tab екранів. */
export function HeaderMenuButton() {
  const navigation = useNavigation();
  const {colors} = useTheme();

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel="Відкрити меню"
      onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      style={styles.button}>
      <Icon name="menu" size={MENU_ICON_SIZE} color={colors.text} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: sizes.minTap,
    height: sizes.minTap,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
