import React from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, sizes, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  value: string;
  placeholder: string;
  onChangeText: (value: string) => void;
  hint?: string;
};

const SEARCH_ICON_SIZE = 18;

export function SearchField({value, placeholder, onChangeText, hint}: Props) {
  const {colors} = useTheme();

  return (
    <View>
      <View
        style={[
          styles.field,
          {backgroundColor: colors.surface, borderColor: colors.border},
        ]}>
        <Text style={[styles.icon, {color: colors.textMuted}]}>⌕</Text>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          style={[styles.input, {color: colors.text}]}
        />
      </View>
      {hint ? (
        <Text style={[styles.hint, {color: colors.textMuted}]}>{hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    minHeight: sizes.minTap,
    borderRadius: radii.lg,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  icon: {
    fontSize: SEARCH_ICON_SIZE,
  },
  input: {
    flex: 1,
    ...typography.body,
    paddingVertical: spacing.sm,
  },
  hint: {
    ...typography.caption,
    marginTop: spacing.xs,
    marginLeft: spacing.xs,
  },
});
