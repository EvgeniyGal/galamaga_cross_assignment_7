/** Лічильник рендерів RecipeCard, щоб порівняти поведінку до і після memo. */
let recipeCardRenderCount = 0;

/**
 * Пише лог рендера в Metro / Logcat і збільшує лічильник карток.
 * У релізі логи вимкнені, щоб не впливати на продуктивність.
 */
export function logRecipeCardRender(recipeId: string): number {
  recipeCardRenderCount += 1;

  if (__DEV__) {
    console.log(
      `[render] RecipeCard id=${recipeId} total=${recipeCardRenderCount}`,
    );
  }

  return recipeCardRenderCount;
}

export function getRecipeCardRenderCount(): number {
  return recipeCardRenderCount;
}

export function resetRecipeCardRenderCount(): void {
  recipeCardRenderCount = 0;
}

/** Лог рендера рядка кошика. */
export function logShoppingItemRender(itemId: string): void {
  if (__DEV__) {
    console.log(`[render] ShoppingItem id=${itemId}`);
  }
}
