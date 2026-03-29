import { StyleSheet } from 'react-native';

import { Screen } from '../../../../shared/components/Screen';
import { ScreenTitle } from '../../../../shared/components/ScreenTitle';

export function SalonesScreen() {
  return (
    <Screen contentContainerStyle={styles.content} scrollEnabled={false}>
      <ScreenTitle title="Salones" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
  },
});
