/**
 * Мережевий шар застосунку.
 * Усі GET-запити до DummyJSON Recipes зібрані тут, щоб екрани
 * лише зберігали результат у стані й показували UI.
 */

/** Базова адреса публічного REST API рецептів. Ключ не потрібен. */
export const API_URL = 'https://dummyjson.com/recipes';

/** Сирий об’єкт рецепта, який повертає DummyJSON. */
export type ApiRecipe = {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
};

type ApiRecipeListResponse = {
  recipes: ApiRecipe[];
  total: number;
  skip: number;
  limit: number;
};

/**
 * Спільна обгортка над fetch: перевіряє HTTP-статус і парсить JSON.
 * Якщо мережа недоступна, fetch сам кине помилку — її ловить екран.
 */
async function requestJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Помилка запиту: ${response.status}`);
  }

  return (await response.json()) as T;
}

/**
 * Завантажує список рецептів.
 * limit=0 повертає повний набір DummyJSON, без пагінації.
 */
export async function fetchRecipes(): Promise<ApiRecipe[]> {
  const data = await requestJson<ApiRecipeListResponse>(`${API_URL}?limit=0`);
  return data.recipes;
}

/**
 * Завантажує один рецепт за ідентифікатором.
 * recipeId приходить з navigation.navigate(..., { recipeId }).
 */
export async function fetchRecipeById(recipeId: string): Promise<ApiRecipe> {
  return requestJson<ApiRecipe>(`${API_URL}/${recipeId}`);
}
