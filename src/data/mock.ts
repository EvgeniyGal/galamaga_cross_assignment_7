import {ShoppingItemData} from '../types/models';

export const homeCategories = [
  {id: 'all', label: 'Усі'},
  {id: 'lowcal', label: 'До 400 ккал'},
  {id: 'fast', label: 'Швидкі'},
  {id: 'breakfast', label: 'Сніданки'},
] as const;

export const searchFilters = [
  {id: 'kcal', label: 'До 500 ккал'},
  {id: 'time', label: 'До 20 хв'},
  {id: 'portions', label: 'Макс. порцій'},
] as const;

export const fridgeIngredients = [
  {id: 'eggs', label: 'Яйця · 4 шт'},
  {id: 'avocado', label: 'Авокадо · 1 шт'},
  {id: 'bread', label: 'Хліб · 200 г'},
];

export const shoppingItems: ShoppingItemData[] = [
  {id: 'micro', name: 'Мікрогрін', amount: '50 г', price: 65},
  {id: 'yogurt', name: 'Грецький йогурт', amount: '150 г', price: 54},
];

/** Каталог, з якого можна додати продукт у кошик на екрані покупок. */
export const groceryCatalog: ShoppingItemData[] = [
  {id: 'eggs', name: 'Яйця', amount: '10 шт', price: 72},
  {id: 'milk', name: 'Молоко', amount: '1 л', price: 48},
  {id: 'chicken', name: 'Куряче філе', amount: '500 г', price: 189},
  {id: 'rice', name: 'Рис', amount: '400 г', price: 42},
];

export const deliveryFee = 49;

export const orderHistory = [
  {
    id: 'order-1',
    recipeId: '1',
    date: '20.12.2026',
    total: 168,
    status: 'Доставлено',
  },
  {
    id: 'order-2',
    recipeId: '2',
    date: '18.12.2026',
    total: 214,
    status: 'Доставлено',
  },
  {
    id: 'order-3',
    recipeId: '3',
    date: '12.12.2026',
    total: 97,
    status: 'Скасовано',
  },
] as const;
