# Architecture

## Structure

- `src/app`: entrada de la app, providers globales y navegacion.
- `src/shared`: componentes, hooks, services, config y constantes reutilizables.
- `src/features`: modulos aislados por pantalla o caso de uso.

## Shared

En `shared` quedaron centralizados los recursos transversales:

- `services/http`: cliente Axios con soporte para peticiones publicas y privadas.
- `services/auth`: almacenamiento y ciclo de vida de la sesion.
- `providers`: contexto global de autenticacion.
- `components`: piezas UI reutilizables.

## Feature Convention

Cada feature puede crecer con estas capas:

- `domain`: tipos y entidades.
- `application`: casos de uso.
- `infrastructure`: integracion con APIs o servicios externos.
- `presentation`: pantallas, hooks y componentes propios de la feature.
