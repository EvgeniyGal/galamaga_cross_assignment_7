import {ImageSourcePropType} from 'react-native';

export type Recipe = {
  id: string;
  title: string;
  image: ImageSourcePropType;
  minutes: number;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  matchLabel: string;
  category: 'all' | 'fast' | 'breakfast' | 'lowcal';
  ingredients?: string[];
  instructions?: string[];
  servings?: number;
};

export type ShoppingItemData = {
  id: string;
  name: string;
  amount: string;
  price: number;
};

/** Позиція кошика: продукт плюс кількість, якою керує Redux. */
export type CartItem = ShoppingItemData & {
  quantity: number;
};
