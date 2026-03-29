import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { AppStackParamList } from '../../../../app/navigation/navigation.types';
import { useAuthSession } from '../../../../shared/hooks/useAuthSession';
import { getHomeMenuItems } from '../../application/use-cases/get-home-content';
import type { HomeMenuItem } from '../../domain/entities/home-content';

type Navigation = NativeStackNavigationProp<AppStackParamList>;

export function useHomeScreen() {
  const navigation = useNavigation<Navigation>();
  const { clearSession } = useAuthSession();
  const items = getHomeMenuItems();

  const goToScreen = (item: HomeMenuItem) => {
    navigation.navigate(item.route);
  };

  return {
    items,
    goToScreen,
    signOut: clearSession,
  };
}
