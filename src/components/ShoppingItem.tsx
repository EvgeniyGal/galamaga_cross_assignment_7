import React, {memo, useMemo} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, sizes, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {CartItem} from '../types/models';
import {logShoppingItemRender} from '../utils/renderLog';

type Props = {
  item: CartItem;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
};

const STEP_LABEL_SIZE = 18;
const REMOVE_HIT_PADDING = spacing.sm;

/**
 * Рядок кошика.
 * ID товару приходить через пропси, щоб батьківський екран
 * міг відправити Redux-дії видалення та зміни кількості.
 * React.memo лишає рядок без змін, якщо оновилася інша позиція.
 */
function ShoppingItemComponent({item, onIncrease, onDecrease, onRemove}: Props) {
  const {colors} = useTheme();
  logShoppingItemRender(item.id);
  const lineTotal = useMemo(
    () => item.price * item.quantity,
    [item.price, item.quantity],
  );

  return (
    <View
      style={[
        styles.row,
        {backgroundColor: colors.surface, borderColor: colors.border},
      ]}>
      <View style={styles.info}>
        <Text style={[styles.name, {color: colors.text}]}>{item.name}</Text>
        <Text style={[styles.amount, {color: colors.textMuted}]}>
          {item.amount} · {item.price} ₴
        </Text>
        <View style={styles.stepper}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={`Зменшити кількість ${item.name}`}
            style={[styles.stepBtn, {backgroundColor: colors.chip}]}
            onPress={() => onDecrease(item.id)}>
            <Text style={[styles.stepLabel, {color: colors.text}]}>−</Text>
          </TouchableOpacity>
          <Text style={[styles.quantity, {color: colors.text}]}>
            {item.quantity}
          </Text>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={`Збільшити кількість ${item.name}`}
            style={[styles.stepBtn, {backgroundColor: colors.chip}]}
            onPress={() => onIncrease(item.id)}>
            <Text style={[styles.stepLabel, {color: colors.text}]}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.side}>
        <Text style={[styles.price, {color: colors.text}]}>{lineTotal} ₴</Text>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={`Видалити ${item.name}`}
          onPress={() => onRemove(item.id)}
          style={styles.remove}>
          <Text style={[styles.removeLabel, {color: colors.primary}]}>
            Видалити
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export const ShoppingItem = memo(ShoppingItemComponent);

const styles = StyleSheet.create({
  row: {
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    gap: spacing.md,
  },
  info: {flex: 1, gap: spacing.xs},
  name: {...typography.bodyMedium},
  amount: {...typography.caption},
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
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
  quantity: {
    ...typography.bodyMedium,
    minWidth: spacing.lg,
    textAlign: 'center',
  },
  side: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  price: {...typography.bodyMedium},
  remove: {
    paddingVertical: REMOVE_HIT_PADDING,
  },
  removeLabel: {
    ...typography.caption,
  },
});
