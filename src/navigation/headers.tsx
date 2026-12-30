import React from 'react';
import {CustomHeader} from '../components/CustomHeader';
import {HeaderMenuButton} from '../components/HeaderMenuButton';
import {getRecipeById} from '../utils/recipes';

export function HeaderLeftMenu() {
  return <HeaderMenuButton />;
}

export function HomeHeaderTitle() {
  return <CustomHeader title="Головна" />;
}

export function SearchHeaderTitle() {
  return <CustomHeader title="Пошук" />;
}

export function AiHeaderTitle() {
  return <CustomHeader title="AI-Помічник" />;
}

export function SavedHeaderTitle() {
  return <CustomHeader title="Збережені" />;
}

export function CartHeaderTitle() {
  return <CustomHeader title="Кошик" />;
}

export function ProfileHeaderTitle() {
  return <CustomHeader title="Профіль" />;
}

export function FiltersHeaderTitle() {
  return <CustomHeader title="Фільтри" />;
}

export function HelpHeaderTitle() {
  return <CustomHeader title="Допомога" />;
}

export function ContactsHeaderTitle() {
  return <CustomHeader title="Контакти" />;
}

export function RecipeDetailsHeaderTitle({
  route,
}: {
  route: {params?: {recipeId?: string}};
}) {
  const recipe = getRecipeById(route.params?.recipeId);
  return <CustomHeader title={recipe?.title ?? 'Деталі рецепта'} />;
}

function RecipeDetailsTitle(props: {route: {params?: {recipeId?: string}}}) {
  return <RecipeDetailsHeaderTitle route={props.route} />;
}

export function recipeDetailsOptions({
  route,
}: {
  route: {params?: {recipeId?: string}};
}) {
  return {
    headerTitle: () => RecipeDetailsTitle({route}),
    headerBackTitle: 'Назад',
  };
}
