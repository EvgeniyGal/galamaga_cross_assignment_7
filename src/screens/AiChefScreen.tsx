import React, {useEffect, useState} from 'react';
import {ActivityIndicator, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {fetchRecipes} from '../api';
import {ChatBubble} from '../components/ChatBubble';
import {FilterChip} from '../components/FilterChip';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {SearchField} from '../components/SearchField';
import {SCREENS} from '../constants/screens';
import {useTheme} from '../context/ThemeContext';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {Recipe} from '../types/models';
import {AiStackParamList} from '../types/navigation';
import {mapApiRecipe, rememberRecipes} from '../utils/recipes';

const SUGGESTS = ['Вечеря до 450 ккал', 'Замінити молоко', 'Що з курки і рису?'];
const DEFAULT_PORTIONS = 2;

type AiNav = StackNavigationProp<AiStackParamList, typeof SCREENS.AI>;

export function AiChefScreen() {
  const navigation = useNavigation<AiNav>();
  const {colors} = useTheme();
  const [query, setQuery] = useState('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchRecipes()
      .then(result => {
        if (!isMounted) {
          return;
        }
        const mapped = result.map(mapApiRecipe);
        rememberRecipes(mapped);
        const chicken = mapped.find(item =>
          item.title.toLowerCase().includes('chicken'),
        );
        setRecipe(chicken ?? mapped[0] ?? null);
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

  if (error || !recipe) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={[styles.errorTitle, {color: colors.text}]}>
            Немає з'єднання
          </Text>
          <Text style={[styles.statusText, {color: colors.textMuted}]}>
            {error ?? 'Не вдалося підібрати рецепт.'}
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.root}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.suggests}>
            {SUGGESTS.map(item => (
              <FilterChip key={item} label={item} onPress={() => setQuery(item)} />
            ))}
          </View>
          <ChatBubble
            mine
            text="Що приготувати на вечерю з курки і рису до 450 ккал?"
          />
          <ChatBubble
            author="AI-Шеф"
            text={`Пропоную ${recipe.title} — страва з каталогу DummyJSON, її можна відкрити й переглянути інгредієнти.`}
          />
          <View
            style={[
              styles.card,
              {backgroundColor: colors.surface, borderColor: colors.border},
            ]}>
            <Text style={[styles.cardTitle, {color: colors.text}]}>
              {recipe.title}
            </Text>
            <Text style={[styles.cardMeta, {color: colors.textMuted}]}>
              {recipe.minutes} хв · {recipe.calories} ккал/порц
            </Text>
            <Text style={[styles.match, {color: colors.success}]}>
              {recipe.matchLabel}
            </Text>
            <View style={styles.stats}>
              <View style={styles.stat}>
                <Text style={[styles.statValue, {color: colors.text}]}>
                  {recipe.servings ?? DEFAULT_PORTIONS}
                </Text>
                <Text style={[styles.statLabel, {color: colors.textMuted}]}>
                  Порцій
                </Text>
              </View>
              <View style={styles.stat}>
                <Text style={[styles.statValue, {color: colors.text}]}>
                  {recipe.calories}
                </Text>
                <Text style={[styles.statLabel, {color: colors.textMuted}]}>
                  Ккал/порц
                </Text>
              </View>
              <View style={styles.stat}>
                <Text style={[styles.statValue, {color: colors.text}]}>
                  {recipe.minutes}
                </Text>
                <Text style={[styles.statLabel, {color: colors.textMuted}]}>
                  Хвилин
                </Text>
              </View>
            </View>
            <View style={styles.actions}>
              <PrimaryButton
                title="Відкрити рецепт"
                onPress={() =>
                  navigation.navigate(SCREENS.RECIPE_DETAILS, {
                    recipeId: recipe.id,
                    portions: recipe.servings ?? DEFAULT_PORTIONS,
                  })
                }
                style={styles.flex}
              />
              <PrimaryButton title="Зберегти" variant="secondary" style={styles.flex} />
            </View>
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <SearchField
            value={query}
            onChangeText={setQuery}
            placeholder="Запитайте AI-Шефа..."
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
  content: {paddingHorizontal: spacing.screen, gap: spacing.md, paddingBottom: spacing.lg, paddingTop: spacing.md},
  suggests: {flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm},
  card: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
    borderWidth: 1,
  },
  cardTitle: {...typography.bodyMedium},
  cardMeta: {...typography.caption},
  match: {...typography.caption},
  stats: {flexDirection: 'row', justifyContent: 'space-between'},
  stat: {alignItems: 'center', flex: 1},
  statValue: {...typography.bodyMedium},
  statLabel: {...typography.caption},
  actions: {flexDirection: 'row', gap: spacing.sm},
  flex: {flex: 1},
  footer: {padding: spacing.screen},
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
