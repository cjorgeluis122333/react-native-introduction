import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '../../../../shared/components/Screen';
import { useAppTheme } from '../../../../shared/hooks/useAppTheme';
import { HomeSectionList } from '../components/HomeSectionList';
import { useHomeScreen } from '../hooks/useHomeScreen';

export function HomeScreen() {
  const { content } = useHomeScreen();
  const { colors, spacing } = useAppTheme();
  const styles = createStyles(colors, spacing);

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>{content.eyebrow}</Text>
        <Text style={styles.title}>{content.title}</Text>
        <Text style={styles.description}>{content.description}</Text>
      </View>

      <HomeSectionList sections={content.sections} />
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
      gap: spacing.md,
    },
    eyebrow: {
      fontSize: 13,
      fontWeight: '700',
      letterSpacing: 1,
      textTransform: 'uppercase',
      color: colors.primary,
    },
    title: {
      fontSize: 34,
      fontWeight: '700',
      lineHeight: 40,
      color: colors.text,
    },
    description: {
      fontSize: 16,
      lineHeight: 24,
      color: colors.muted,
    },
  });
