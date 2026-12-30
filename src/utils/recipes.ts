import {ApiRecipe} from '../api';
import {Recipe} from '../types/models';

/** Кеш уже завантажених рецептів, щоб заголовок деталей міг показати назву. */
const recipeCache = new Map<string, Recipe>();

/**
 * Перетворює відповідь DummyJSON у модель Recipe, яку вже вміють
 * показувати RecipeCard і екран деталей.
 */
export function mapApiRecipe(item: ApiRecipe): Recipe {
  const minutes = item.prepTimeMinutes + item.cookTimeMinutes;
  const calories = item.caloriesPerServing;
  const mealTypes = item.mealType ?? [];

  // Категорію беремо з mealType і часу приготування, щоб чіпи головної лишилися робочими.
  let category: Recipe['category'] = 'all';
  if (mealTypes.includes('Breakfast')) {
    category = 'breakfast';
  } else if (minutes <= 20) {
    category = 'fast';
  } else if (calories <= 400) {
    category = 'lowcal';
  }

  return {
    id: String(item.id),
    title: item.name,
    image: {uri: item.image},
    minutes,
    calories,
    // DummyJSON не віддає БЖВ, тому макроси лишаємо нульовими.
    protein: 0,
    fat: 0,
    carbs: 0,
    matchLabel: `${item.ingredients.length} інгредієнтів · на ${item.servings} порції`,
    category,
    ingredients: item.ingredients ?? [],
    instructions: item.instructions ?? [],
    servings: item.servings,
  };
}

/** Зберігає рецепти після успішного запиту. */
export function rememberRecipes(recipes: Recipe[]): void {
  recipes.forEach(recipe => {
    recipeCache.set(recipe.id, recipe);
  });
}

/** Повертає рецепт із кешу або undefined, якщо його ще не завантажували. */
export function getRecipeById(recipeId?: string): Recipe | undefined {
  if (!recipeId) {
    return undefined;
  }

  return recipeCache.get(recipeId);
}
