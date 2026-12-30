import React from 'react';
import {Alert, StyleSheet, Text, View} from 'react-native';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import {useTheme} from '../context/ThemeContext';
import {spacing} from '../theme/spacing';
import {typography} from '../theme/typography';
import {PrimaryButton} from './PrimaryButton';

const AVATAR_SIZE = 44;
const AVATAR_ICON_SIZE = 22;

/** Кастомний вміст бокового меню: профіль, пункти навігації та вихід. */
export function DrawerContent(props: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();
  const {colors} = useTheme();

  const onLogout = () => {
    Alert.alert('Вихід', 'Вийти з облікового запису СмакAI?', [
      {text: 'Скасувати', style: 'cancel'},
      {text: 'Вийти', style: 'destructive'},
    ]);
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[
        styles.content,
        {paddingTop: insets.top + spacing.md, paddingBottom: insets.bottom + spacing.lg},
      ]}>
      <View style={[styles.header, {borderBottomColor: colors.border}]}>
        <View style={[styles.avatar, {backgroundColor: colors.primarySoft}]}>
          <Icon name="person" size={AVATAR_ICON_SIZE} color={colors.primary} />
        </View>
        <View>
          <Text style={[styles.name, {color: colors.text}]}>Євген Галамага</Text>
          <Text style={[styles.email, {color: colors.textMuted}]}>
            smakai.user@example.com
          </Text>
        </View>
      </View>
      <DrawerItemList {...props} />
      <View style={styles.footer}>
        <PrimaryButton title="Вийти" variant="secondary" onPress={onLogout} />
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    marginBottom: spacing.sm,
    borderBottomWidth: 1,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    ...typography.bodyMedium,
  },
  email: {
    ...typography.caption,
  },
  footer: {
    marginTop: 'auto',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
});
