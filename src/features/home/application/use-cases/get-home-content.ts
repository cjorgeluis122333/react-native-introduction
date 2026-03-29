import type { HomeMenuItem } from '../../domain/entities/home-content';

export function getHomeMenuItems(): HomeMenuItem[] {
  return [
    {
      route: 'Salones',
      title: 'Salones',
      description: 'Accede al modulo de salones.',
    },
    {
      route: 'Socios',
      title: 'Socios',
      description: 'Accede al modulo de socios.',
    },
  ];
}
