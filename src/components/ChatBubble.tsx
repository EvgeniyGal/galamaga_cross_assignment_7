import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  author?: string;
  text: string;
  mine?: boolean;
};

export function ChatBubble({author, text, mine = false}: Props) {
  const {colors} = useTheme();

  return (
    <View
      style={[
        styles.bubble,
        mine ? styles.mine : styles.theirs,
        mine
          ? {backgroundColor: colors.primary}
          : {backgroundColor: colors.surface, borderColor: colors.border},
      ]}>
      {author ? (
        <Text style={[styles.author, {color: colors.honey}]}>{author}</Text>
      ) : null}
      <Text style={[styles.text, {color: mine ? colors.white : colors.text}]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '86%',
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.xs,
  },
  mine: {
    alignSelf: 'flex-end',
  },
  theirs: {
    alignSelf: 'flex-start',
    borderWidth: 1,
  },
  author: {
    ...typography.caption,
  },
  text: {
    ...typography.body,
  },
});
