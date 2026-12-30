export const TABLET_BREAKPOINT = 768;
export const COMPACT_BREAKPOINT = 360;

export function isLandscape(width: number, height: number) {
  return width > height;
}

export function contentMaxWidth(width: number) {
  return width >= TABLET_BREAKPOINT ? 720 : width;
}

export function recipeColumns(width: number, height: number) {
  if (width >= TABLET_BREAKPOINT || isLandscape(width, height)) {
    return 2;
  }
  return 1;
}
