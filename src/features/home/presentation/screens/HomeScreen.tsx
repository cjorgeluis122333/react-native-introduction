import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../../../../shared/components/AppButton';
import { Screen } from '../../../../shared/components/Screen';
import { ScreenTitle } from '../../../../shared/components/ScreenTitle';
import { useAppTheme } from '../../../../shared/hooks/useAppTheme';
import { HomeSectionList } from '../components/HomeSectionList';
import { useHomeScreen } from '../hooks/useHomeScreen';

export function HomeScreen() {
  const { colors, spacing } = useAppTheme();
  const { goToScreen, items, signOut } = useHomeScreen();
  const styles = createStyles(colors, spacing);

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>Panel</Text>
        <ScreenTitle title="Home" />
        <Text style={styles.description}>
          Desde aqui puedes navegar a las pantallas disponibles del proyecto.
        </Text>
      </View>

      <HomeSectionList items={items} onPressItem={goToScreen} />

      <AppButton label="Cerrar sesion" onPress={signOut} variant="ghost" />
    </Screen>
  );
}

const createStyles = (
  colors: ReturnType<typeof useAppTheme>['colors'],
  spacing: ReturnType<typeof useAppTheme>['spacing'],
) =>
  StyleSheet.create({
    content: {
      gap: spacing.xl,
    },
    hero: {
      gap: spacing.sm,
    },
    eyebrow: {
      fontSize: 13,
      fontWeight: '700',
      letterSpacing: 1,
      textTransform: 'uppercase',
      color: colors.primary,
    },
    description: {
      fontSize: 16,
      lineHeight: 24,
      color: colors.muted,
    },
  });
