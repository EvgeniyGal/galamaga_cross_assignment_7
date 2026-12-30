import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {ActivityIndicator, FlatList, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {fetchRecipes} from '../api';
import {CategoryList} from '../components/CategoryList';
import {IngredientChip} from '../components/IngredientChip';
import {RecipeCard} from '../components/RecipeCard';
import {Screen} from '../components/Screen';
import {SearchField} from '../components/SearchField';
import {SCREENS} from '../constants/screens';
import {useTheme} from '../context/ThemeContext';
import {fridgeIngredients, searchFilters} from '../data/mock';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {Recipe} from '../types/models';
import {SearchStackParamList} from '../types/navigation';
import {mapApiRecipe, rememberRecipes} from '../utils/recipes';
import {getRecipeCardRenderCount} from '../utils/renderLog';

type SearchNav = StackNavigationProp<SearchStackParamList, typeof SCREENS.SEARCH>;

export function SearchScreen() {
  const navigation = useNavigation<SearchNav>();
  const {colors} = useTheme();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('kcal');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Той самий список рецептів з API, далі фільтруємо вже на клієнті.
  useEffect(() => {
    let isMounted = true;

    fetchRecipes()
      .then(result => {
        if (!isMounted) {
          return;
        }
        const mapped = result.map(mapApiRecipe);
        rememberRecipes(mapped);
        setRecipes(mapped);
      })
      .catch(err => {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Не вдалося завантажити рецепти. Перевірте мережу.',
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const results = useMemo(
    () =>
      recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(query.toLowerCase()),
      ),
    [query, recipes],
  );

  const handleOpenRecipe = useCallback(
    (recipeId: string) => {
      navigation.navigate(SCREENS.RECIPE_DETAILS, {recipeId});
    },
    [navigation],
  );

  const renderRecipe = useCallback(
    ({item}: {item: Recipe}) => (
      <View style={styles.cardWrap}>
        <RecipeCard recipe={item} showMatch onPress={handleOpenRecipe} />
      </View>
    ),
    [handleOpenRecipe],
  );

  if (loading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.statusText, {color: colors.textMuted}]}>
            Завантаження рецептів...
          </Text>
        </View>
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={[styles.errorTitle, {color: colors.text}]}>
            Немає з'єднання
          </Text>
          <Text style={[styles.statusText, {color: colors.textMuted}]}>
            {error}
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={results}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.padded}>
              <SearchField
                value={query}
                onChangeText={setQuery}
                placeholder="Додати інгредієнт..."
                hint="Наприклад: яйця, авокадо, курка"
              />
              <View style={styles.sectionHead}>
                <Text style={[styles.sectionTitle, {color: colors.text}]}>
                  Мої інгредієнти
                </Text>
                <Text style={[styles.link, {color: colors.primary}]}>Очистити</Text>
              </View>
              <View style={styles.chips}>
                {fridgeIngredients.map(item => (
                  <IngredientChip key={item.id} label={item.label} onRemove={() => undefined} />
                ))}
                <IngredientChip label="+ Додати" add />
              </View>
              <CategoryList items={searchFilters} activeId={filter} onChange={setFilter} />
              <View style={[styles.aiBox, {backgroundColor: colors.honeySoft}]}>
                <Text style={[styles.aiTitle, {color: colors.text}]}>
                  Знайдено {results.length} рецептів з API
                </Text>
                <Text style={[styles.aiText, {color: colors.textMuted}]}>
                  Пошук працює за назвою страви з DummyJSON.
                </Text>
              </View>
              {__DEV__ ? (
                <Text style={[styles.aiText, {color: colors.textMuted}]}>
                  Рендерів RecipeCard: {getRecipeCardRenderCount()}
                </Text>
              ) : null}
              <Text style={[styles.sectionTitle, {color: colors.text}]}>Результати</Text>
            </View>
          </View>
        }
        renderItem={renderRecipe}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {paddingBottom: spacing.xxl},
  header: {gap: spacing.md, paddingTop: spacing.md},
  padded: {paddingHorizontal: spacing.screen, gap: spacing.md},
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {...typography.title},
  link: {...typography.caption},
  chips: {flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm},
  aiBox: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  aiTitle: {...typography.bodyMedium},
  aiText: {...typography.caption},
  cardWrap: {paddingHorizontal: spacing.screen, marginTop: spacing.md},
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.screen,
    gap: spacing.md,
  },
  errorTitle: {
    ...typography.title,
  },
  statusText: {
    ...typography.body,
    textAlign: 'center',
  },
});
