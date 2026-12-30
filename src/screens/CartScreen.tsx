import React, {useCallback, useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {RouteProp, useFocusEffect, useRoute} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {fetchRecipeById} from '../api';
import {DeliveryToggle} from '../components/DeliveryToggle';
import {PriceSummary} from '../components/PriceSummary';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {ShoppingItem} from '../components/ShoppingItem';
import {SCREENS} from '../constants/screens';
import {useTheme} from '../context/ThemeContext';
import {deliveryFee, groceryCatalog} from '../data/mock';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {CartStackParamList} from '../types/navigation';
import {RootState} from '../store';
import {
  DEFAULT_CART_QUANTITY,
  MIN_CART_QUANTITY,
  addItem,
  removeItem,
  updateQuantity,
} from '../store/cartSlice';
import {getRecipeById, mapApiRecipe, rememberRecipes} from '../utils/recipes';

type CartRoute = RouteProp<CartStackParamList, typeof SCREENS.CART>;

const DEFAULT_PORTIONS = 2;
const DELIVERY_MODE = 'delivery' as const;
const NO_DELIVERY_FEE = 0;
const ADD_BUTTON_MIN_WIDTH = 108;

export function CartScreen() {
  const route = useRoute<CartRoute>();
  const {colors} = useTheme();
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart);
  const [mode, setMode] = useState<'delivery' | 'pickup'>(DELIVERY_MODE);
  const [subtitle, setSubtitle] = useState('Для: рецепт з каталогу · 2 порції');
  const recipeId = route.params?.recipeId;
  const portions = route.params?.portions ?? DEFAULT_PORTIONS;
  const itemsCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );
  const itemsTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );
  const fee = mode === DELIVERY_MODE ? deliveryFee : NO_DELIVERY_FEE;

  // Підтягуємо назву рецепта з кешу або повторним GET, якщо користувач прийшов з деталей.
  useFocusEffect(
    useCallback(() => {
      const cached = getRecipeById(recipeId);
      if (cached) {
        setSubtitle(`Для: ${cached.title} · ${portions} порції`);
        return;
      }

      if (!recipeId) {
        return;
      }

      fetchRecipeById(recipeId)
        .then(result => {
          const mapped = mapApiRecipe(result);
          rememberRecipes([mapped]);
          setSubtitle(`Для: ${mapped.title} · ${portions} порції`);
        })
        .catch(() => {
          setSubtitle(`Для: рецепт ${recipeId} · ${portions} порції`);
        });
    }, [portions, recipeId]),
  );

  const handleRemove = (id: string) => {
    dispatch(removeItem(id));
  };

  const handleIncrease = (id: string) => {
    const item = cart.find(entry => entry.id === id);
    if (!item) {
      return;
    }
    dispatch(updateQuantity({id, quantity: item.quantity + DEFAULT_CART_QUANTITY}));
  };

  const handleDecrease = (id: string) => {
    const item = cart.find(entry => entry.id === id);
    if (!item) {
      return;
    }

    // Нижче мінімуму не опускаємося: видалення робить окрема кнопка.
    if (item.quantity <= MIN_CART_QUANTITY) {
      return;
    }

    dispatch(updateQuantity({id, quantity: item.quantity - DEFAULT_CART_QUANTITY}));
  };

  return (
    <Screen>
      <View style={styles.root}>
        <Text style={[styles.subtitle, {color: colors.textMuted}]}>{subtitle}</Text>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={[styles.section, {color: colors.text}]}>
            Кошик · {itemsCount} шт
          </Text>
          {cart.length === 0 ? (
            <Text style={[styles.empty, {color: colors.textMuted}]}>
              Кошик порожній. Додайте продукти з каталогу нижче.
            </Text>
          ) : (
            cart.map(item => (
              <ShoppingItem
                key={item.id}
                item={item}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onRemove={handleRemove}
              />
            ))
          )}
          <Text style={[styles.section, {color: colors.text}]}>Додати продукт</Text>
          {groceryCatalog.map(product => (
            <View
              key={product.id}
              style={[
                styles.catalogRow,
                {backgroundColor: colors.surface, borderColor: colors.border},
              ]}>
              <View style={styles.catalogInfo}>
                <Text style={[styles.catalogName, {color: colors.text}]}>
                  {product.name}
                </Text>
                <Text style={[styles.catalogMeta, {color: colors.textMuted}]}>
                  {product.amount} · {product.price} ₴
                </Text>
              </View>
              <PrimaryButton
                title="Додати"
                variant="secondary"
                onPress={() => dispatch(addItem(product))}
                style={styles.addButton}
              />
            </View>
          ))}
          <Text style={[styles.section, {color: colors.text}]}>Спосіб отримання</Text>
          <DeliveryToggle value={mode} onChange={setMode} />
          <PriceSummary
            itemsCount={itemsCount}
            itemsTotal={itemsTotal}
            deliveryFee={fee}
          />
          <PrimaryButton title="Оформити замовлення" />
          <PrimaryButton title="Поділитися списком" variant="secondary" />
        </ScrollView>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
  subtitle: {
    ...typography.caption,
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.md,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.xxl,
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  section: {...typography.title},
  empty: {...typography.body},
  catalogRow: {
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  catalogInfo: {flex: 1, gap: spacing.xs},
  catalogName: {...typography.bodyMedium},
  catalogMeta: {...typography.caption},
  addButton: {minWidth: ADD_BUTTON_MIN_WIDTH},
});
