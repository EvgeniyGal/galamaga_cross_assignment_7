import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {PrimaryButton} from './PrimaryButton';

type Props = {
  text: string;
  actionLabel?: string;
  onApply?: () => void;
};

export function AiHintCard({text, actionLabel = 'Застосувати', onApply}: Props) {
  const {colors} = useTheme();

  return (
    <View style={[styles.card, {backgroundColor: colors.honeySoft}]}>
      <View style={styles.header}>
        <Text style={[styles.title, {color: colors.text}]}>AI-підказка</Text>
        <PrimaryButton title={actionLabel} variant="honey" onPress={onApply} />
      </View>
      <Text style={[styles.text, {color: colors.text}]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    ...typography.bodyMedium,
    flex: 1,
  },
  text: {
    ...typography.caption,
  },
});
