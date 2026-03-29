import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';

export function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>Expo + React Native + TypeScript</Text>
      <Text style={styles.title}>Base limpia para empezar a construir.</Text>
      <Text style={styles.description}>
        Edita esta pantalla o reemplazala por tu primera feature. La estructura ya
        esta lista para crecer dentro de src/.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: colors.background,
  },
  eyebrow: {
    marginBottom: 12,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.primary,
  },
  title: {
    marginBottom: 16,
    fontSize: 36,
    fontWeight: '700',
    lineHeight: 42,
    color: colors.text,
  },
  description: {
    maxWidth: 420,
    fontSize: 16,
    lineHeight: 24,
    color: colors.muted,
  },
});
