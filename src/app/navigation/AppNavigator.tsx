import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HomeScreen } from '../../features/home/presentation/screens/HomeScreen';
import { SalonesScreen } from '../../features/salones/presentation/screens/SalonesScreen';
import { SociosScreen } from '../../features/socios/presentation/screens/SociosScreen';
import type { AppStackParamList } from './navigation.types';

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen component={HomeScreen} name="Home" options={{ title: 'Home' }} />
      <Stack.Screen
        component={SalonesScreen}
        name="Salones"
        options={{ title: 'Salones' }}
      />
      <Stack.Screen
        component={SociosScreen}
        name="Socios"
        options={{ title: 'Socios' }}
      />
    </Stack.Navigator>
  );
}
