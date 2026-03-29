import { APP_NAME } from '../../../../shared/constants/app.constants';

import type { HomeScreenContent } from '../../domain/entities/home-content';

export function getHomeContent(): HomeScreenContent {
  return {
    eyebrow: `${APP_NAME} starter`,
    title: 'Arquitectura modular lista para crecer.',
    description:
      'Cada feature vive aislada con su propia logica, mientras que todo lo reutilizable queda centralizado en shared/.',
    sections: [
      {
        id: 'shared',
        title: 'Shared reutilizable',
        description:
          'Componentes, hooks, services, constantes y theme se concentran en un unico lugar para evitar duplicacion.',
      },
      {
        id: 'features',
        title: 'Features aisladas',
        description:
          'Cada pantalla se modela como un modulo independiente con capas propias para presentation, application y domain.',
      },
      {
        id: 'scalable',
        title: 'Escalable desde el inicio',
        description:
          'La app arranca simple, pero la estructura ya esta lista para sumar navegacion, estado global y nuevas pantallas.',
      },
    ],
  };
}
