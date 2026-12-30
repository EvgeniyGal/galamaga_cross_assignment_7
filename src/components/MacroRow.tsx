import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  minutes: number;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
};

export function MacroRow({minutes, calories, protein, fat, carbs}: Props) {
  const {colors} = useTheme();
  const hasMacros = protein > 0 || fat > 0 || carbs > 0;

  return (
    <View style={styles.wrap}>
      <Text style={[styles.meta, {color: colors.textMuted}]}>
        {minutes} хв · {calories} ккал/порц
      </Text>
      {hasMacros ? (
        <View style={styles.tags}>
          <Text
            style={[
              styles.tag,
              {color: colors.success, backgroundColor: colors.successSoft},
            ]}>
            Б {protein} г
          </Text>
          <Text
            style={[
              styles.tag,
              {color: colors.success, backgroundColor: colors.successSoft},
            ]}>
            Ж {fat} г
          </Text>
          <Text
            style={[
              styles.tag,
              {color: colors.success, backgroundColor: colors.successSoft},
            ]}>
            В {carbs} г
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {gap: spacing.sm},
  meta: {...typography.caption},
  tags: {flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap'},
  tag: {
    ...typography.caption,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
});
