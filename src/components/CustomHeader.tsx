import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {typography} from '../theme/typography';

type Props = {
  title: string;
};

/** Кастомний заголовок для headerTitle у Stack / Drawer. */
export function CustomHeader({title}: Props) {
  const {colors} = useTheme();

  return <Text style={[styles.title, {color: colors.text}]}>{title}</Text>;
}

const styles = StyleSheet.create({
  title: {
    ...typography.h2,
  },
});
