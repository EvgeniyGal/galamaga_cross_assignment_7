import {configureStore} from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

/** Глобальний store застосунку. Поки що в ньому живе лише кошик. */
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
