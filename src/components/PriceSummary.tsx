import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  itemsCount: number;
  itemsTotal: number;
  deliveryFee: number;
};

export function PriceSummary({itemsCount, itemsTotal, deliveryFee}: Props) {
  const {colors} = useTheme();
  const total = itemsTotal + deliveryFee;

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={[styles.label, {color: colors.textMuted}]}>
          Товари: {itemsCount} шт
        </Text>
        <Text style={[styles.value, {color: colors.text}]}>{itemsTotal} ₴</Text>
      </View>
      <View style={styles.row}>
        <Text style={[styles.label, {color: colors.textMuted}]}>Доставка</Text>
        <Text style={[styles.value, {color: colors.text}]}>{deliveryFee} ₴</Text>
      </View>
      <View style={styles.row}>
        <Text style={[styles.totalLabel, {color: colors.text}]}>Разом</Text>
        <Text style={[styles.totalValue, {color: colors.primary}]}>{total} ₴</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {gap: spacing.sm},
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {...typography.body},
  value: {...typography.body},
  totalLabel: {...typography.title},
  totalValue: {...typography.h2},
});
