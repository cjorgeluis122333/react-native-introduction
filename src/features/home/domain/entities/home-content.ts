import type { AppStackParamList } from '../../../../app/navigation/navigation.types';

export type HomeMenuItem = {
  route: keyof AppStackParamList;
  title: string;
  description: string;
};
