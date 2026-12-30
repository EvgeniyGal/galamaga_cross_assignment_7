import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {Recipe} from '../types/models';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  recipe: Recipe;
  onPress?: () => void;
  onSharePress?: () => void;
};

const THUMB_SIZE = 64;

export function SavedRecipeRow({recipe, onPress, onSharePress}: Props) {
  const {colors} = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.row,
        {backgroundColor: colors.surface, borderColor: colors.border},
      ]}
      onPress={onPress}
      activeOpacity={0.9}>
      <Image source={recipe.image} style={styles.image} />
      <View style={styles.body}>
        <Text style={[styles.title, {color: colors.text}]}>{recipe.title}</Text>
        <Text style={[styles.meta, {color: colors.textMuted}]}>
          {recipe.minutes} хв · {recipe.calories} ккал
        </Text>
      </View>
      <TouchableOpacity onPress={onSharePress} style={styles.share}>
        <Text style={[styles.shareLabel, {color: colors.primary}]}>Поділитися</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
  },
  image: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: radii.md,
  },
  body: {flex: 1, gap: spacing.xs},
  title: {...typography.bodyMedium},
  meta: {...typography.caption},
  share: {padding: spacing.sm},
  shareLabel: {...typography.caption},
});
