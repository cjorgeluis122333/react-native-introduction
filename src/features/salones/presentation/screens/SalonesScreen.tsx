import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../../../../shared/components/AppButton';
import { InfoCard } from '../../../../shared/components/InfoCard';
import { Screen } from '../../../../shared/components/Screen';
import { ScreenTitle } from '../../../../shared/components/ScreenTitle';
import { useAppTheme } from '../../../../shared/hooks/useAppTheme';
import { useSalonesScreen } from '../hooks/useSalonesScreen';

function formatHallDescription(
  fecha: string,
  nombre: string,
  hora: string,
  pago: string,
  abono: string,
  pases: number,
) {
  return [
    `Fecha: ${fecha}`,
    `Nombre: ${nombre || 'Disponible'}`,
    `Hora: ${hora || 'Sin hora'}`,
    `Pago: ${pago}`,
    `Abono: ${abono}`,
    `Pases: ${pases}`,
  ].join(' | ');
}

export function SalonesScreen() {
  const { colors, spacing } = useAppTheme();
  const { error, halls, isLoading, reload } = useSalonesScreen();
  const styles = createStyles(colors, spacing);

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <ScreenTitle title="Salones" />
        <Text style={styles.description}>
          Listado obtenido desde el endpoint autenticado `/halls-control`.
        </Text>
      </View>

      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      ) : null}

      {!isLoading && error ? (
        <View style={styles.feedback}>
          <Text style={styles.error}>{error}</Text>
          <AppButton label="Reintentar" onPress={reload} variant="ghost" />
        </View>
      ) : null}

      {!isLoading && !error ? (
        <View style={styles.list}>
          {halls.map((hall) => (
            <InfoCard
              key={hall.ind}
              title={hall.salon}
              description={formatHallDescription(
                hall.fecha,
                hall.nombre,
                hall.hora,
                hall.pago,
                hall.abono,
                hall.pases,
              )}
            />
          ))}
        </View>
      ) : null}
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
    header: {
      gap: spacing.sm,
    },
    description: {
      fontSize: 15,
      lineHeight: 22,
      color: colors.muted,
    },
    centered: {
      flex: 1,
      minHeight: 220,
      alignItems: 'center',
      justifyContent: 'center',
    },
    feedback: {
      gap: spacing.md,
    },
    error: {
      fontSize: 14,
      color: colors.danger,
    },
    list: {
      gap: spacing.lg,
    },
  });
