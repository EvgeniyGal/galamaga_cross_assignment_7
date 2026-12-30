import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {Recipe} from '../types/models';
import {radii, sizes, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {MatchBadge} from './MatchBadge';

type Props = {
  recipe: Recipe;
  onPress?: () => void;
  onSavePress?: () => void;
  compact?: boolean;
  showMatch?: boolean;
};

const IMAGE_HEIGHT = 84;
const IMAGE_HEIGHT_COMPACT = 72;
const SAVE_HIT_SIZE = 36;
const SAVE_ICON_SIZE = 20;
const IMAGE_WIDTH_RATIO = 0.22;

export function RecipeCard({
  recipe,
  onPress,
  onSavePress,
  compact = false,
  showMatch = false,
}: Props) {
  const {width} = useWindowDimensions();
  const {colors} = useTheme();
  const thumb = Math.max(sizes.recipeThumb, Math.round(width * IMAGE_WIDTH_RATIO));

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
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
      </View>
      <TouchableOpacity
        onPress={onSavePress}
        style={styles.save}
        accessibilityRole="button"
        accessibilityLabel="Зберегти рецепт">
        <Text style={[styles.saveIcon, {color: colors.primary}]}>♡</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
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
  save: {
    width: SAVE_HIT_SIZE,
    height: SAVE_HIT_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveIcon: {
    fontSize: SAVE_ICON_SIZE,
  },
});
