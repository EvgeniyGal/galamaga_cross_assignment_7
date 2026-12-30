import React from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, sizes, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  title: string;
  onPress?: () => void;
  icon?: string;
  variant?: 'primary' | 'secondary' | 'honey';
  style?: ViewStyle;
};

const SHADOW_OPACITY = 0.12;
const SHADOW_RADIUS = 10;
const SHADOW_OFFSET_Y = 4;
const ANDROID_ELEVATION = 3;
const ACTIVE_OPACITY = 0.85;

export function PrimaryButton({
  title,
  onPress,
  icon,
  variant = 'primary',
  style,
}: Props) {
  const {colors} = useTheme();
  const palette = {
    primary: {bg: colors.primary, fg: colors.white},
    secondary: {bg: colors.surface, fg: colors.primary},
    honey: {bg: colors.honey, fg: colors.text},
  }[variant];

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={ACTIVE_OPACITY}
      onPress={onPress}
      style={[
        styles.button,
        {backgroundColor: palette.bg, shadowColor: colors.shadow},
        variant === 'secondary' && [
          styles.secondary,
          {borderColor: colors.primary},
        ],
        style,
      ]}>
      <View style={styles.content}>
        {icon ? <Text style={[styles.icon, {color: palette.fg}]}>{icon}</Text> : null}
        <Text style={[styles.title, {color: palette.fg}]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: sizes.minTap,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowOpacity: SHADOW_OPACITY,
        shadowRadius: SHADOW_RADIUS,
        shadowOffset: {width: 0, height: SHADOW_OFFSET_Y},
      },
      android: {elevation: ANDROID_ELEVATION},
    }),
  },
  secondary: {
    borderWidth: 1,
    elevation: 0,
    shadowOpacity: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  icon: {
    fontSize: 16,
  },
  title: {
    ...typography.bodyMedium,
  },
});
