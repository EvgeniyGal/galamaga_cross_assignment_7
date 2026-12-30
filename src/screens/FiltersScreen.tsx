import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {CategoryList} from '../components/CategoryList';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {useTheme} from '../context/ThemeContext';
import {homeCategories} from '../data/mock';
import {navigateToHomeWithFilters} from '../navigation/navigate';
import {spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

const CALORIE_FILTERS = [
  {id: '0', label: 'Без ліміту'},
  {id: '400', label: 'До 400 ккал'},
  {id: '500', label: 'До 500 ккал'},
] as const;

const NO_CALORIE_LIMIT = '0';

export function FiltersScreen() {
  const navigation = useNavigation();
  const {colors} = useTheme();
  const [category, setCategory] = useState('all');
  const [calories, setCalories] = useState(NO_CALORIE_LIMIT);

  return (
    <Screen>
      <View style={styles.wrap}>
        <Text style={[styles.lead, {color: colors.textMuted}]}>
          Оберіть категорію та ліміт калорій — параметри передадуться на головний екран.
        </Text>
        <Text style={[styles.section, {color: colors.text}]}>Категорія</Text>
        <CategoryList items={homeCategories} activeId={category} onChange={setCategory} />
        <Text style={[styles.section, {color: colors.text}]}>Калорійність</Text>
        <CategoryList
          items={CALORIE_FILTERS}
          activeId={calories}
          onChange={setCalories}
        />
        <PrimaryButton
          title="Застосувати фільтри"
          onPress={() =>
            navigateToHomeWithFilters(navigation, {
              category,
              maxCalories:
                calories === NO_CALORIE_LIMIT ? undefined : Number(calories),
            })
          }
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: {
    padding: spacing.screen,
    gap: spacing.lg,
  },
  lead: {
    ...typography.body,
  },
  section: {
    ...typography.title,
  },
});
