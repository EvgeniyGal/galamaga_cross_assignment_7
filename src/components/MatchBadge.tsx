import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  label: string;
  tone?: 'success' | 'warning';
};

export function MatchBadge({label, tone = 'success'}: Props) {
  const {colors} = useTheme();
  const success = tone === 'success';

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: success ? colors.successSoft : colors.honeySoft,
        },
      ]}>
      <Text
        style={[
          styles.label,
          {color: success ? colors.success : colors.honey},
        ]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  label: {...typography.caption},
});
