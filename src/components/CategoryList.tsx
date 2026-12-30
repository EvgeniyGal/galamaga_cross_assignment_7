import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {spacing} from '../theme/spacing';
import {FilterChip} from './FilterChip';

type Item = {id: string; label: string};

type Props = {
  items: readonly Item[];
  activeId: string;
  onChange: (id: string) => void;
};

export function CategoryList({items, activeId, onChange}: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.list}
      contentContainerStyle={styles.content}>
      {items.map(item => (
        <FilterChip
          key={item.id}
          label={item.label}
          active={item.id === activeId}
          onPress={() => onChange(item.id)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 0,
  },
  content: {
    gap: spacing.sm,
    paddingRight: spacing.sm,
    alignItems: 'center',
  },
});
