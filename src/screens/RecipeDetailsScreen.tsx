import React, {useEffect, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {fetchRecipeById} from '../api';
import {AiHintCard} from '../components/AiHintCard';
import {ErrorState} from '../components/ErrorState';
import {MacroRow} from '../components/MacroRow';
import {PortionStepper} from '../components/PortionStepper';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {useTheme} from '../context/ThemeContext';
import {navigateToCart} from '../navigation/navigate';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {Recipe} from '../types/models';
import {RecipeDetailsParams} from '../types/navigation';
import {addItem} from '../store/cartSlice';
import {mapApiRecipe, rememberRecipes} from '../utils/recipes';

type DetailsRoute = RouteProp<{RecipeDetails: RecipeDetailsParams | undefined}, 'RecipeDetails'>;

const DEFAULT_PORTIONS = 2;
const STEP_INDEX_SIZE = 24;
/** Орієнтовна ціна інгредієнта: DummyJSON не віддає вартість продуктів. */
const DEFAULT_INGREDIENT_PRICE = 35;
const INGREDIENT_PACK_AMOUNT = '1 уп.';

function ingredientCartId(name: string) {
  return `ing-${name.toLowerCase().replace(/\s+/g, '-')}`;
}

export function RecipeDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute<DetailsRoute>();
  const {colors} = useTheme();
  const dispatch = useDispatch();
  const recipeId = route.params?.recipeId;
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(Boolean(recipeId));
  const [error, setError] = useState<string | null>(null);
  const [portions, setPortions] = useState(route.params?.portions ?? DEFAULT_PORTIONS);

  // За recipeId з навігації повторно запитуємо деталі рецепта з API.
  useEffect(() => {
    if (!recipeId) {
      return;
    }

    let isMounted = true;

    const loadRecipe = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchRecipeById(recipeId);
        const mapped = mapApiRecipe(result);

        if (isMounted) {
          rememberRecipes([mapped]);
          setRecipe(mapped);
          setPortions(route.params?.portions ?? mapped.servings ?? DEFAULT_PORTIONS);
        }
      } catch (err) {
        if (isMounted) {
          const message =
            err instanceof Error
              ? err.message
              : 'Не вдалося завантажити рецепт. Перевірте мережу.';
          setError(message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadRecipe();

    return () => {
      isMounted = false;
    };
  }, [recipeId, route.params?.portions]);

  const calories = useMemo(
    () => (recipe ? recipe.calories * portions : 0),
    [portions, recipe],
  );
  const ingredients = recipe?.ingredients ?? [];
  const instructions = recipe?.instructions ?? [];

  // Валідація: без recipeId показуємо помилку, а не порожній екран.
  if (!recipeId) {
    return (
      <Screen>
        <ErrorState
          title="Рецепт не передано"
          message="Параметр recipeId відсутній. Поверніться до списку й відкрийте картку ще раз."
          onAction={() => navigation.goBack()}
        />
      </Screen>
    );
  }

  if (loading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.statusText, {color: colors.textMuted}]}>
            Завантаження рецепта...
          </Text>
        </View>
      </Screen>
    );
  }

  if (error || !recipe) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={[styles.errorTitle, {color: colors.text}]}>
            Рецепт не знайдено
          </Text>
          <Text style={[styles.statusText, {color: colors.textMuted}]}>
            {error ?? `Немає рецепта з ідентифікатором «${recipeId}».`}
          </Text>
          <PrimaryButton title="Назад" onPress={() => navigation.goBack()} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={[styles.root, {backgroundColor: colors.background}]}>
        <ScrollView contentContainerStyle={styles.content}>
          <Image source={recipe.image} style={styles.hero} />
          <Text style={[styles.title, {color: colors.text}]}>{recipe.title}</Text>
          <MacroRow
            minutes={recipe.minutes}
            calories={recipe.calories}
            protein={recipe.protein}
            fat={recipe.fat}
            carbs={recipe.carbs}
          />
          <PortionStepper
            portions={portions}
            calories={calories}
            hint={`Рецепт розрахований на ${recipe.servings ?? portions} порції`}
            onChange={setPortions}
          />
          <AiHintCard text="Калорійність узята з API DummyJSON і вказана на одну порцію." />
          <Text style={[styles.section, {color: colors.text}]}>Інгредієнти</Text>
          {ingredients.map(item => (
            <Text key={item} style={[styles.ingredient, {color: colors.text}]}>
              • {item}
            </Text>
          ))}
          <Text style={[styles.section, {color: colors.text}]}>Приготування</Text>
          {instructions.map((step, index) => (
            <View key={`${index}-${step}`} style={styles.step}>
              <View style={[styles.stepIndex, {backgroundColor: colors.primarySoft}]}>
                <Text style={[styles.stepIndexLabel, {color: colors.primary}]}>
                  {index + 1}
                </Text>
              </View>
              <Text style={[styles.stepText, {color: colors.text}]}>{step}</Text>
            </View>
          ))}
        </ScrollView>
        <View style={[styles.footer, {backgroundColor: colors.background}]}>
          <PrimaryButton
            title="Оформити список покупок"
            onPress={() => {
              // Кладемо інгредієнти рецепта в Redux-кошик, потім відкриваємо вкладку.
              ingredients.forEach(name => {
                dispatch(
                  addItem({
                    id: ingredientCartId(name),
                    name,
                    amount: INGREDIENT_PACK_AMOUNT,
                    price: DEFAULT_INGREDIENT_PRICE,
                  }),
                );
              });
              navigateToCart(navigation, {recipeId: recipe.id, portions});
            }}
          />
          <PrimaryButton
            title="Назад"
            variant="secondary"
            onPress={() => navigation.goBack()}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
  content: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.xxl,
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  hero: {
    width: '100%',
    height: 180,
    borderRadius: radii.xl,
  },
  title: {...typography.h2},
  section: {...typography.title, marginTop: spacing.sm},
  ingredient: {...typography.body},
  step: {flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start'},
  stepIndex: {
    width: STEP_INDEX_SIZE,
    height: STEP_INDEX_SIZE,
    borderRadius: STEP_INDEX_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepIndexLabel: {...typography.caption},
  stepText: {...typography.body, flex: 1},
  footer: {
    padding: spacing.screen,
    gap: spacing.sm,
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
