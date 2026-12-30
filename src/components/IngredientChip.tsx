import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  label: string;
  onRemove?: () => void;
  add?: boolean;
  onPress?: () => void;
};

const REMOVE_ICON_SIZE = 16;

export function IngredientChip({label, onRemove, add = false, onPress}: Props) {
  const {colors} = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chip,
        {backgroundColor: add ? colors.primarySoft : colors.chip},
      ]}
      activeOpacity={0.85}>
      <Text style={[styles.label, {color: add ? colors.primary : colors.text}]}>
        {label}
      </Text>
      {onRemove ? (
        <View>
          <Text style={[styles.remove, {color: colors.textMuted}]}>×</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  label: {
    ...typography.caption,
  },
  remove: {
    fontSize: REMOVE_ICON_SIZE,
  },
});
