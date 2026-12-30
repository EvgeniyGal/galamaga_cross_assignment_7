import React, {useContext, useState} from 'react';
import {StyleSheet, Switch, Text, View} from 'react-native';
import {Screen} from '../components/Screen';
import {ThemeContext} from '../context/ThemeContext';
import {THEME_DARK} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

export function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [lowCalorie, setLowCalorie] = useState(false);
  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    return null;
  }

  const {theme, colors, toggleTheme} = themeContext;
  const isDark = theme === THEME_DARK;

  return (
    <Screen>
      <View style={styles.wrap}>
        <View
          style={[
            styles.row,
            {backgroundColor: colors.surface, borderColor: colors.border},
          ]}>
          <View style={styles.copy}>
            <Text style={[styles.title, {color: colors.text}]}>Темна тема</Text>
            <Text style={[styles.meta, {color: colors.textMuted}]}>
              Змінює фон екрана, картки й колір тексту
            </Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{true: colors.primarySoft, false: colors.border}}
            thumbColor={isDark ? colors.primary : colors.surface}
          />
        </View>
        <View
          style={[
            styles.row,
            {backgroundColor: colors.surface, borderColor: colors.border},
          ]}>
          <View style={styles.copy}>
            <Text style={[styles.title, {color: colors.text}]}>Сповіщення</Text>
            <Text style={[styles.meta, {color: colors.textMuted}]}>
              Нагадування про збережені рецепти
            </Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{true: colors.primarySoft, false: colors.border}}
            thumbColor={notifications ? colors.primary : colors.surface}
          />
        </View>
        <View
          style={[
            styles.row,
            {backgroundColor: colors.surface, borderColor: colors.border},
          ]}>
          <View style={styles.copy}>
            <Text style={[styles.title, {color: colors.text}]}>
              Ціль до 400 ккал
            </Text>
            <Text style={[styles.meta, {color: colors.textMuted}]}>
              Показувати легші рецепти першими
            </Text>
          </View>
          <Switch
            value={lowCalorie}
            onValueChange={setLowCalorie}
            trackColor={{true: colors.primarySoft, false: colors.border}}
            thumbColor={lowCalorie ? colors.primary : colors.surface}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    padding: spacing.screen,
    gap: spacing.md,
  },
  row: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  copy: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    ...typography.bodyMedium,
  },
  meta: {
    ...typography.caption,
  },
});
