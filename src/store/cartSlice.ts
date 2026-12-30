import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {shoppingItems} from '../data/mock';
import {CartItem, ShoppingItemData} from '../types/models';

/** Початкова кількість для нової позиції кошика. */
export const DEFAULT_CART_QUANTITY = 1;

/** Мінімальна кількість, нижче якої позицію не зменшуємо. */
export const MIN_CART_QUANTITY = 1;

const initialState: CartItem[] = shoppingItems.map(item => ({
  ...item,
  quantity: DEFAULT_CART_QUANTITY,
}));

type AddItemPayload = ShoppingItemData & {
  quantity?: number;
};

/**
 * Slice кошика покупок.
 * addItem додає продукт або збільшує кількість, якщо він уже є в списку.
 */
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<AddItemPayload>) => {
      const quantity = action.payload.quantity ?? DEFAULT_CART_QUANTITY;
      const existing = state.find(item => item.id === action.payload.id);

      if (existing) {
        existing.quantity += quantity;
        return;
      }

      state.push({
        id: action.payload.id,
        name: action.payload.name,
        amount: action.payload.amount,
        price: action.payload.price,
        quantity,
      });
    },
    removeItem: (state, action: PayloadAction<string>) => {
      return state.filter(item => item.id !== action.payload);
    },
    updateQuantity: (
      state,
      action: PayloadAction<{id: string; quantity: number}>,
    ) => {
      const item = state.find(entry => entry.id === action.payload.id);

      if (item) {
        item.quantity = Math.max(MIN_CART_QUANTITY, action.payload.quantity);
      }
    },
    incrementItem: (state, action: PayloadAction<string>) => {
      const item = state.find(entry => entry.id === action.payload);

      if (item) {
        item.quantity += DEFAULT_CART_QUANTITY;
      }
    },
    decrementItem: (state, action: PayloadAction<string>) => {
      const item = state.find(entry => entry.id === action.payload);

      // Нижче мінімуму не опускаємося: видалення робить окрема кнопка.
      if (item && item.quantity > MIN_CART_QUANTITY) {
        item.quantity -= DEFAULT_CART_QUANTITY;
      }
    },
  },
});

export const {addItem, removeItem, updateQuantity, incrementItem, decrementItem} =
  cartSlice.actions;
export default cartSlice.reducer;
