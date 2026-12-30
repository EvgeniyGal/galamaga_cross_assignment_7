import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {useTheme} from '../context/ThemeContext';
import {Recipe} from '../types/models';
import {radii, sizes, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {logRecipeCardRender} from '../utils/renderLog';
import {MatchBadge} from './MatchBadge';

type Props = {
  recipe: Recipe;
  onPress?: (recipeId: string) => void;
  onSavePress?: () => void;
  compact?: boolean;
  showMatch?: boolean;
};

const IMAGE_HEIGHT = 84;
const IMAGE_HEIGHT_COMPACT = 72;
const SAVE_HIT_SIZE = 36;
const SAVE_ICON_SIZE = 20;
const IMAGE_WIDTH_RATIO = 0.22;
const DETAILS_HEIGHT = 72;
const ANIMATION_MS = 240;
const CHEVRON_SIZE = 18;
const PREVIEW_INGREDIENT_COUNT = 3;

/**
 * Картка рецепта в списку.
 * Натискання на картку відкриває деталі, а стрілка розгортає короткий опис
 * з анімацією висоти й прозорості через Reanimated.
 * React.memo пропускає ререндер, якщо recipe і колбеки не змінилися.
 */
function RecipeCardComponent({
  recipe,
  onPress,
  onSavePress,
  compact = false,
  showMatch = false,
}: Props) {
  const {width} = useWindowDimensions();
  const {colors} = useTheme();
  logRecipeCardRender(recipe.id);
  const thumb = useMemo(
    () => Math.max(sizes.recipeThumb, Math.round(width * IMAGE_WIDTH_RATIO)),
    [width],
  );
  const previewIngredients = useMemo(
    () => (recipe.ingredients ?? []).slice(0, PREVIEW_INGREDIENT_COUNT).join(', '),
    [recipe.ingredients],
  );
  const [expanded, setExpanded] = useState(false);
  const progress = useSharedValue(0);

  // FlatList перевикористовує рядки, тому при зміні рецепта ховаємо деталі.
  useEffect(() => {
    setExpanded(false);
    progress.value = 0;
  }, [progress, recipe.id]);

  const toggleExpanded = useCallback(() => {
    setExpanded(current => {
      const next = !current;
      progress.value = withTiming(next ? 1 : 0, {duration: ANIMATION_MS});
      return next;
    });
  }, [progress]);

  const handlePress = useCallback(() => {
    onPress?.(recipe.id);
  }, [onPress, recipe.id]);

  const detailsStyle = useAnimatedStyle(() => ({
    height: progress.value * DETAILS_HEIGHT,
    opacity: progress.value,
    transform: [{translateY: (1 - progress.value) * -6}],
  }));

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{rotate: `${progress.value * 180}deg`}],
  }));

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={handlePress}
      style={[
        styles.card,
        compact && styles.compact,
        {backgroundColor: colors.surface, borderColor: colors.border},
      ]}>
      <Image
        source={recipe.image}
        style={[styles.image, {width: thumb}, compact ? styles.imageCompact : styles.imageRegular]}
      />
      <View style={styles.body}>
        <Text style={[styles.title, {color: colors.text}]} numberOfLines={2}>
          {recipe.title}
        </Text>
        {showMatch ? <MatchBadge label={recipe.matchLabel} /> : null}
        <Text style={[styles.meta, {color: colors.textMuted}]}>
          {recipe.minutes} хв · {recipe.calories} ккал
        </Text>
        <Animated.View style={[styles.details, detailsStyle]}>
          <Text style={[styles.detailsText, {color: colors.textMuted}]} numberOfLines={3}>
            {recipe.matchLabel}
            {previewIngredients ? ` · ${previewIngredients}` : ''}
          </Text>
        </Animated.View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          onPress={onSavePress}
          style={styles.save}
          accessibilityRole="button"
          accessibilityLabel="Зберегти рецепт">
          <Text style={[styles.saveIcon, {color: colors.primary}]}>♡</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={toggleExpanded}
          style={styles.save}
          accessibilityRole="button"
          accessibilityLabel={expanded ? 'Згорнути деталі рецепта' : 'Розгорнути деталі рецепта'}>
          <Animated.Text style={[styles.chevron, {color: colors.primary}, chevronStyle]}>
            ⌄
          </Animated.Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

export const RecipeCard = memo(RecipeCardComponent);

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    borderWidth: 1,
  },
  compact: {
    padding: spacing.sm,
  },
  image: {
    borderRadius: radii.md,
  },
  imageRegular: {
    height: IMAGE_HEIGHT,
  },
  imageCompact: {
    height: IMAGE_HEIGHT_COMPACT,
  },
  body: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    ...typography.bodyMedium,
  },
  meta: {
    ...typography.caption,
  },
  details: {
    overflow: 'hidden',
  },
  detailsText: {
    ...typography.caption,
  },
  actions: {
    alignItems: 'center',
  },
  save: {
    width: SAVE_HIT_SIZE,
    height: SAVE_HIT_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveIcon: {
    fontSize: SAVE_ICON_SIZE,
  },
  chevron: {
    fontSize: CHEVRON_SIZE,
    fontWeight: '700',
  },
});
