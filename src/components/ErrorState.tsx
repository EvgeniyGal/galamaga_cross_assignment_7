import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {PrimaryButton} from './PrimaryButton';

type Props = {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** Екран помилки, якщо між екранами не передали обов’язкові параметри. */
export function ErrorState({
  title,
  message,
  actionLabel = 'Назад',
  onAction,
}: Props) {
  const {colors} = useTheme();

  return (
    <View style={[styles.wrap, {backgroundColor: colors.background}]}>
      <Text style={[styles.title, {color: colors.text}]}>{title}</Text>
      <Text style={[styles.message, {color: colors.textMuted}]}>{message}</Text>
      {onAction ? <PrimaryButton title={actionLabel} onPress={onAction} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.screen,
    gap: spacing.md,
  },
  title: {
    ...typography.h2,
  },
  message: {
    ...typography.body,
  },
});
