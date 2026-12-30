import React from 'react';
import {Linking, StyleSheet, Text, View} from 'react-native';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

export function ContactsScreen() {
  const {colors} = useTheme();

  return (
    <Screen>
      <View style={styles.wrap}>
        <Text style={[styles.lead, {color: colors.textMuted}]}>
          Підтримка СмакAI на зв’язку щодня з 9:00 до 21:00.
        </Text>
        <View
          style={[
            styles.card,
            {backgroundColor: colors.surface, borderColor: colors.border},
          ]}>
          <Text style={[styles.label, {color: colors.textMuted}]}>Email</Text>
          <Text style={[styles.value, {color: colors.text}]}>support@smakai.app</Text>
          <Text style={[styles.label, {color: colors.textMuted}]}>Телефон</Text>
          <Text style={[styles.value, {color: colors.text}]}>+380 44 123 45 67</Text>
        </View>
        <PrimaryButton
          title="Написати в підтримку"
          onPress={() => Linking.openURL('mailto:support@smakai.app')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    padding: spacing.screen,
    gap: spacing.lg,
  },
  lead: {
    ...typography.body,
  },
  card: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
    borderWidth: 1,
  },
  label: {
    ...typography.caption,
  },
  value: {
    ...typography.bodyMedium,
    marginBottom: spacing.sm,
  },
});
