import React from 'react';
import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Option = {id: string; title: string; subtitle: string};

type Props = {
  visible: boolean;
  recipeTitle: string;
  onClose: () => void;
};

const CHEVRON_SIZE = 22;

const OPTIONS: Option[] = [
  {
    id: 'link',
    title: 'Копіювати посилання',
    subtitle: 'Надіслати будь-яким способом',
  },
  {
    id: 'telegram',
    title: 'Telegram',
    subtitle: 'Надіслати друзям у месенджер',
  },
  {
    id: 'pdf',
    title: 'Картка з калоріями PDF',
    subtitle: 'Зберегти або надіслати файл',
  },
];

export function ShareSheet({visible, recipeTitle, onClose}: Props) {
  const {colors} = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity
        style={[styles.overlay, {backgroundColor: colors.overlay}]}
        activeOpacity={1}
        onPress={onClose}>
        <View style={[styles.sheet, {backgroundColor: colors.background}]}>
          <Text style={[styles.title, {color: colors.text}]}>Поділитися рецептом</Text>
          <Text style={[styles.subtitle, {color: colors.textMuted}]}>{recipeTitle}</Text>
          {OPTIONS.map(option => (
            <TouchableOpacity
              key={option.id}
              style={[styles.option, {backgroundColor: colors.surface}]}
              onPress={onClose}>
              <View style={styles.optionText}>
                <Text style={[styles.optionTitle, {color: colors.text}]}>
                  {option.title}
                </Text>
                <Text style={[styles.optionSubtitle, {color: colors.textMuted}]}>
                  {option.subtitle}
                </Text>
              </View>
              <Text style={[styles.chevron, {color: colors.textMuted}]}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    padding: spacing.xl,
    gap: spacing.md,
  },
  title: {...typography.h2},
  subtitle: {...typography.caption},
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.md,
    padding: spacing.md,
  },
  optionText: {flex: 1, gap: spacing.xs},
  optionTitle: {...typography.bodyMedium},
  optionSubtitle: {...typography.caption},
  chevron: {fontSize: CHEVRON_SIZE},
});
