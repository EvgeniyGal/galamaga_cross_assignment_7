import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, sizes, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Mode = 'delivery' | 'pickup';

type Props = {
  value: Mode;
  onChange: (mode: Mode) => void;
};

export function DeliveryToggle({value, onChange}: Props) {
  const {colors} = useTheme();

  return (
    <View style={[styles.wrap, {backgroundColor: colors.chip}]}>
      <TouchableOpacity
        style={[
          styles.item,
          value === 'delivery' && {backgroundColor: colors.surface},
        ]}
        onPress={() => onChange('delivery')}>
        <Text
          style={[
            styles.label,
            {color: value === 'delivery' ? colors.text : colors.textMuted},
            value === 'delivery' && styles.activeLabel,
          ]}>
          Доставка
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.item,
          value === 'pickup' && {backgroundColor: colors.surface},
        ]}
        onPress={() => onChange('pickup')}>
        <Text
          style={[
            styles.label,
            {color: value === 'pickup' ? colors.text : colors.textMuted},
            value === 'pickup' && styles.activeLabel,
          ]}>
          Куплю сам
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    borderRadius: radii.lg,
    padding: spacing.xs,
    gap: spacing.xs,
  },
  item: {
    flex: 1,
    minHeight: sizes.minTap,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.body,
  },
  activeLabel: {
    fontWeight: '600',
  },
});
