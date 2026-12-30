import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, sizes, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  portions: number;
  calories: number;
  hint: string;
  onChange: (value: number) => void;
};

const MIN_PORTIONS = 1;
const STEP_LABEL_SIZE = 20;

export function PortionStepper({portions, calories, hint, onChange}: Props) {
  const {colors} = useTheme();

  return (
    <View
      style={[
        styles.card,
        {backgroundColor: colors.surface, borderColor: colors.border},
      ]}>
      <Text style={[styles.title, {color: colors.text}]}>
        Калькулятор порцій і калорій
      </Text>
      <View style={styles.row}>
        <View style={styles.stepper}>
          <TouchableOpacity
            style={[styles.stepBtn, {backgroundColor: colors.chip}]}
            onPress={() => onChange(Math.max(MIN_PORTIONS, portions - 1))}>
            <Text style={[styles.stepLabel, {color: colors.text}]}>−</Text>
          </TouchableOpacity>
          <Text style={[styles.portions, {color: colors.text}]}>
            {portions} порції
          </Text>
          <TouchableOpacity
            style={[styles.stepBtn, {backgroundColor: colors.chip}]}
            onPress={() => onChange(portions + 1)}>
            <Text style={[styles.stepLabel, {color: colors.text}]}>+</Text>
          </TouchableOpacity>
        </View>
        <View>
          <Text style={[styles.totalLabel, {color: colors.textMuted}]}>Разом</Text>
          <Text style={[styles.calories, {color: colors.primary}]}>
            {calories} ккал
          </Text>
        </View>
      </View>
      <Text style={[styles.hint, {color: colors.textMuted}]}>{hint}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    gap: spacing.sm,
  },
  title: {
    ...typography.bodyMedium,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  stepBtn: {
    width: sizes.minTap,
    height: sizes.minTap,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLabel: {
    fontSize: STEP_LABEL_SIZE,
  },
  portions: {
    ...typography.bodyMedium,
  },
  totalLabel: {
    ...typography.caption,
    textAlign: 'right',
  },
  calories: {
    ...typography.h2,
  },
  hint: {
    ...typography.caption,
  },
});
