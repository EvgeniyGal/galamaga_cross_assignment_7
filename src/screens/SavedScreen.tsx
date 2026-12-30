import React, {useCallback, useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, StyleSheet, Text, View} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {fetchRecipes} from '../api';
import {CategoryList} from '../components/CategoryList';
import {SavedRecipeRow} from '../components/SavedRecipeRow';
import {Screen} from '../components/Screen';
import {ShareSheet} from '../components/ShareSheet';
import {SCREENS} from '../constants/screens';
import {useTheme} from '../context/ThemeContext';
import {spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {Recipe} from '../types/models';
import {SavedStackParamList} from '../types/navigation';
import {mapApiRecipe, rememberRecipes} from '../utils/recipes';

const TABS = [
  {id: 'saved', label: 'Збережені'},
  {id: 'mine', label: 'Мої рецепти'},
  {id: 'shared', label: 'Спільні'},
];

const SAVED_PREVIEW_COUNT = 3;

type SavedNav = StackNavigationProp<SavedStackParamList, typeof SCREENS.SAVED>;

export function SavedScreen() {
  const navigation = useNavigation<SavedNav>();
  const {colors} = useTheme();
  const [tab, setTab] = useState('saved');
  const [shareRecipe, setShareRecipe] = useState<Recipe | null>(null);
  const [refreshedAt, setRefreshedAt] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Оновлюємо список щоразу, коли користувач повертається на вкладку.
  useFocusEffect(
    useCallback(() => {
      setRefreshedAt(new Date().toLocaleTimeString('uk-UA'));
    }, []),
  );

  useEffect(() => {
    let isMounted = true;

    fetchRecipes()
      .then(result => {
        if (!isMounted) {
          return;
        }
        const mapped = result.map(mapApiRecipe);
        rememberRecipes(mapped);
        setRecipes(mapped.slice(0, SAVED_PREVIEW_COUNT));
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
      <View style={styles.root}>
        <View style={styles.tabs}>
          <CategoryList items={TABS} activeId={tab} onChange={setTab} />
          {refreshedAt ? (
            <Text style={[styles.meta, {color: colors.textMuted}]}>
              Оновлено о {refreshedAt}
            </Text>
          ) : null}
        </View>
        <FlatList
          data={recipes}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.list}
          renderItem={({item}) => (
            <SavedRecipeRow
              recipe={item}
              onPress={() =>
                navigation.navigate(SCREENS.RECIPE_DETAILS, {recipeId: item.id})
              }
              onSharePress={() => setShareRecipe(item)}
            />
          )}
        />
        <ShareSheet
          visible={Boolean(shareRecipe)}
          recipeTitle={
            shareRecipe
              ? `${shareRecipe.title} · ${shareRecipe.calories} ккал/порц`
              : ''
          }
          onClose={() => setShareRecipe(null)}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
  tabs: {paddingHorizontal: spacing.screen, marginBottom: spacing.sm, paddingTop: spacing.md, gap: spacing.sm},
  meta: {...typography.caption},
  list: {
    padding: spacing.screen,
    gap: spacing.md,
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
