import React, {useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {fetchRecipes} from '../api';
import {AiBanner} from '../components/AiBanner';
import {CategoryList} from '../components/CategoryList';
import {RecipeCard} from '../components/RecipeCard';
import {Screen} from '../components/Screen';
import {SearchField} from '../components/SearchField';
import {SCREENS} from '../constants/screens';
import {ThemeContext} from '../context/ThemeContext';
import {homeCategories} from '../data/mock';
import {navigateToAiTab, navigateToSearchTab} from '../navigation/navigate';
import {colors as fallbackColors} from '../theme/colors';
import {spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {Recipe} from '../types/models';
import {HomeStackParamList} from '../types/navigation';
import {recipeColumns} from '../utils/layout';
import {mapApiRecipe, rememberRecipes} from '../utils/recipes';

type HomeRoute = RouteProp<HomeStackParamList, typeof SCREENS.HOME>;
type HomeNav = StackNavigationProp<HomeStackParamList, typeof SCREENS.HOME>;

export function HomeScreen() {
  const navigation = useNavigation<HomeNav>();
  const route = useRoute<HomeRoute>();
  const {width, height} = useWindowDimensions();
  const themeContext = useContext(ThemeContext);
  const colors = themeContext?.colors ?? fallbackColors;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(route.params?.category ?? 'all');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const maxCalories = route.params?.maxCalories;
  const columns = recipeColumns(width, height);

  // Якщо фільтри прийшли з Drawer, підхоплюємо їх під час фокусу екрана.
  useEffect(() => {
    if (route.params?.category) {
      setCategory(route.params.category);
    }
  }, [route.params?.category]);

  // GET-запит до DummyJSON: зберігаємо список у стані, показуємо завантаження або помилку.
  useEffect(() => {
    let isMounted = true;

    const loadRecipes = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchRecipes();
        const mapped = result.map(mapApiRecipe);

        if (isMounted) {
          rememberRecipes(mapped);
          setRecipes(mapped);
        }
      } catch (err) {
        if (isMounted) {
          const message =
            err instanceof Error
              ? err.message
              : 'Не вдалося завантажити рецепти. Перевірте мережу.';
          setError(message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadRecipes();

    return () => {
      isMounted = false;
    };
  }, []);

  const data = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesCategory =
        category === 'all' ||
        recipe.category === category ||
        (category === 'lowcal' && recipe.calories <= 400);
      const matchesCalories = !maxCalories || recipe.calories <= maxCalories;
      const matchesQuery = recipe.title.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesCalories && matchesQuery;
    });
  }, [category, maxCalories, query, recipes]);

  const handleOpenRecipe = useCallback(
    (recipeId: string) => {
      navigation.navigate(SCREENS.RECIPE_DETAILS, {recipeId});
    },
    [navigation],
  );

  const handleOpenSearch = useCallback(() => {
    navigateToSearchTab(navigation);
  }, [navigation]);

  const handleOpenAi = useCallback(() => {
    navigateToAiTab(navigation);
  }, [navigation]);

  const renderRecipe = useCallback(
    ({item}: {item: Recipe}) => (
      <View style={[styles.cardWrap, columns > 1 && styles.cardHalf]}>
        <RecipeCard recipe={item} onPress={handleOpenRecipe} />
      </View>
    ),
    [columns, handleOpenRecipe],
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
        data={data}
        key={columns}
        numColumns={columns}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.content}
        columnWrapperStyle={columns > 1 ? styles.columns : undefined}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.hello, {color: colors.text}]}>
              Привіт, Євгене!
            </Text>
            <Text style={[styles.lead, {color: colors.textMuted}]}>
              Що приготуємо сьогодні?
            </Text>
            <SearchField
              value={query}
              onChangeText={setQuery}
              placeholder="Пошук рецептів або продуктів..."
              hint={query ? `Підказка: рецепти з «${query}»` : undefined}
            />
            <AiBanner
              title="Що в холодильнику?"
              description="Додайте продукти, які є вдома, і AI підбере рецепти та порахує порції."
              actionLabel="Підібрати з AI →"
              onPress={handleOpenAi}
            />
            <CategoryList
              items={homeCategories}
              activeId={category}
              onChange={setCategory}
            />
            {maxCalories ? (
              <Text style={[styles.filterHint, {color: colors.primary}]}>
                Фільтр: до {maxCalories} ккал
              </Text>
            ) : null}
            <View style={styles.sectionHead}>
              <Text style={[styles.sectionTitle, {color: colors.text}]}>
                Рекомендовані рецепти
              </Text>
              <TouchableOpacity onPress={handleOpenSearch}>
                <Text style={[styles.link, {color: colors.primary}]}>Усі →</Text>
              </TouchableOpacity>
            </View>
          </View>
        }
        renderItem={renderRecipe}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xxl,
  },
  header: {
    gap: spacing.lg,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.screen,
  },
  hello: {
    ...typography.h1,
  },
  lead: {
    ...typography.body,
    marginTop: -spacing.md,
  },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    ...typography.title,
  },
  link: {
    ...typography.caption,
  },
  filterHint: {
    ...typography.caption,
  },
  columns: {
    gap: spacing.md,
    paddingHorizontal: spacing.screen,
  },
  cardWrap: {
    paddingHorizontal: spacing.screen,
    marginBottom: spacing.md,
  },
  cardHalf: {
    flex: 1,
    paddingHorizontal: 0,
  },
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
