import { StyleSheet } from 'react-native';

import { Screen } from '../../../../shared/components/Screen';
import { ScreenTitle } from '../../../../shared/components/ScreenTitle';

export function SociosScreen() {
  return (
    <Screen contentContainerStyle={styles.content} scrollEnabled={false}>
      <ScreenTitle title="Socios" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
  },
});
