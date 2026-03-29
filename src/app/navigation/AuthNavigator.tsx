import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '../../features/login/presentation/screens/LoginScreen';
import type { AuthStackParamList } from './navigation.types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        component={LoginScreen}
        name="Login"
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}
