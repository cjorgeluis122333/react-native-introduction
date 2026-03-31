import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../../../../shared/components/AppButton';
import { AppTextField } from '../../../../shared/components/AppTextField';
import { Screen } from '../../../../shared/components/Screen';
import { ScreenTitle } from '../../../../shared/components/ScreenTitle';
import { useAppTheme } from '../../../../shared/hooks/useAppTheme';
import { useLoginScreen } from '../hooks/useLoginScreen';

export function LoginScreen() {
  const { colors, spacing } = useAppTheme();
  const { credentials, error, isSubmitting, submit, updateField } = useLoginScreen();
  const styles = createStyles(colors, spacing);

  return (
    <Screen contentContainerStyle={styles.content} scrollEnabled={false}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Acceso</Text>
          <ScreenTitle title="Login" />
          <Text style={styles.description}>
            Inicia sesion con tu ACC para acceder a las pantallas privadas del proyecto.
          </Text>
        </View>

        <View style={styles.form}>
          <AppTextField
            autoCapitalize="none"
            keyboardType="numeric"
            label="ACC"
            onChangeText={(value) => updateField('acc', value)}
            placeholder="5"
            value={credentials.acc}
          />
          <AppTextField
            label="Contrasena"
            onChangeText={(value) => updateField('password', value)}
            placeholder="Tu contrasena"
            secureTextEntry
            value={credentials.password}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <AppButton label="Entrar" loading={isSubmitting} onPress={submit} />
        </View>
      </View>
    </Screen>
  );
}

const createStyles = (
  colors: ReturnType<typeof useAppTheme>['colors'],
  spacing: ReturnType<typeof useAppTheme>['spacing'],
) =>
  StyleSheet.create({
    content: {
      justifyContent: 'center',
    },
    card: {
      gap: spacing.xl,
      padding: spacing.xl,
      borderRadius: 24,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    header: {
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
      fontSize: 15,
      lineHeight: 22,
      color: colors.muted,
    },
    form: {
      gap: spacing.md,
    },
    error: {
      fontSize: 14,
      color: colors.danger,
    },
  });
