import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {PrimaryButton} from './PrimaryButton';

type Props = {
  title: string;
  description: string;
  actionLabel: string;
  onPress?: () => void;
};

export function AiBanner({title, description, actionLabel, onPress}: Props) {
  const {colors} = useTheme();

  return (
    <View style={[styles.card, {backgroundColor: colors.honeySoft}]}>
      <Text style={[styles.kicker, {color: colors.honey}]}>AI</Text>
      <Text style={[styles.title, {color: colors.text}]}>{title}</Text>
      <Text style={[styles.description, {color: colors.textMuted}]}>
        {description}
      </Text>
      <PrimaryButton
        title={actionLabel}
        variant="honey"
        onPress={onPress}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.xl,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  kicker: {
    ...typography.caption,
  },
  title: {
    ...typography.title,
  },
  description: {
    ...typography.caption,
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
});
