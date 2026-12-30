import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export function FilterChip({label, active = false, onPress}: Props) {
  const {colors} = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.chip,
        {backgroundColor: active ? colors.primary : colors.chip},
      ]}>
      <Text style={[styles.label, {color: active ? colors.white : colors.text}]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
  },
  label: {
    ...typography.caption,
  },
});
