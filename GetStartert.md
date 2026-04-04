# Get Starter Guide

## Objetivo de este proyecto

Este proyecto es una base de React Native con Expo, TypeScript, navegacion, autenticacion y consumo de API.
La idea es que puedas crecer el proyecto sin mezclar responsabilidades y sin terminar con codigo repetido o dificil de mantener.

La arquitectura esta pensada para separar:

- configuracion global de la app
- piezas reutilizables compartidas
- funcionalidades encapsuladas por feature

---

## 1. Como crear un proyecto como este desde cero

### Crear la base con Expo + TypeScript

```bash
npx create-expo-app@latest . --template blank-typescript
```

### Instalar soporte web

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
```

### Instalar navegacion, storage y cliente HTTP

```bash
npx expo install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage axios
```

### Comandos utiles

```bash
npm start
npm run web
npm run android
npm run ios
npx tsc --noEmit
```

---

## 2. Dependencias principales y para que sirven

- `expo`: base del proyecto.
- `typescript`: tipado estatico.
- `@react-navigation/native` y `@react-navigation/native-stack`: navegacion entre pantallas.
- `axios`: cliente HTTP para peticiones.
- `@react-native-async-storage/async-storage`: persistencia local de la sesion.
- `react-native-web` y `react-dom`: soporte para navegador.

---

## 3. Estructura del proyecto

```text
src/
  app/
    navigation/
    providers/
    AppRoot.tsx

  shared/
    components/
    config/
    constants/
    hooks/
    providers/
    services/
    theme/
    types/

  features/
    login/
    home/
    salones/
    socios/
```

### `src/app`

Aqui va la configuracion global de la aplicacion.

- `AppRoot.tsx`: entrada principal de la app.
- `providers/`: providers globales como autenticacion y safe area.
- `navigation/`: navegadores y tipos de rutas.

### `src/shared`

Aqui vive todo lo reutilizable entre varias pantallas o features.

- `components/`: botones, inputs, layouts, tarjetas, titulos.
- `config/`: configuraciones globales, por ejemplo la base URL.
- `constants/`: constantes reutilizables.
- `hooks/`: hooks globales.
- `providers/`: contextos globales.
- `services/`: cliente HTTP, storage, logger, etc.
- `theme/`: colores, spacing, radios.
- `types/`: tipos compartidos.

### `src/features`

Cada feature debe vivir aislada dentro de su propia carpeta.

En este proyecto ya existen:

- `login`
- `home`
- `salones`
- `socios`

La idea es que cada feature tenga su propia logica y no dependa de detalles internos de otra feature.

---

## 4. Como funciona la arquitectura interna de una feature

La convencion usada es esta:

```text
features/nombre-feature/
  domain/
  application/
  infrastructure/
  presentation/
```

### `domain`

Aqui van tipos, entidades y modelos del negocio.

Ejemplo:

- `features/salones/domain/entities/hall.ts`

### `application`

Aqui van los casos de uso. Esta capa decide que se hace, pero no dibuja UI ni conoce detalles de pantalla.

Ejemplo:

- `features/salones/application/use-cases/get-halls.ts`

### `infrastructure`

Aqui va la comunicacion con APIs o servicios externos.

Ejemplo:

- `features/login/infrastructure/services/auth-api.service.ts`
- `features/salones/infrastructure/services/halls-api.service.ts`

### `presentation`

Aqui vive la parte visual de la feature.

Ejemplo:

- `screens/`: pantallas
- `hooks/`: hooks propios de esa pantalla
- `components/`: piezas UI exclusivas de esa feature

---

## 5. Como funciona la navegacion

El flujo actual es este:

1. `App.tsx` carga `AppRoot.tsx`
2. `AppRoot.tsx` monta `AppProviders`
3. `AppProviders` monta providers globales
4. `RootNavigator` decide si mostrar:
   - `AuthNavigator` si no hay sesion
   - `AppNavigator` si ya existe sesion

Archivos importantes:

- `src/app/AppRoot.tsx`
- `src/app/providers/AppProviders.tsx`
- `src/app/navigation/RootNavigator.tsx`
- `src/app/navigation/AuthNavigator.tsx`
- `src/app/navigation/AppNavigator.tsx`
- `src/app/navigation/navigation.types.ts`

### Navegadores actuales

- `Login` es la primera pantalla si no existe sesion.
- `Home` es la pantalla principal luego del login.
- Desde `Home` puedes navegar a `Salones` y `Socios`.

---

## 6. Como funciona la autenticacion

### Piezas principales

- `src/shared/providers/AuthSessionProvider.tsx`
- `src/shared/hooks/useAuthSession.ts`
- `src/shared/services/auth/auth-session.store.ts`
- `src/shared/types/auth.types.ts`

### Flujo de sesion

1. El usuario hace login.
2. La feature `login` llama al endpoint `/login`.
3. La respuesta trae `access_token`, `token_type`, `user` y `socio_info`.
4. Esa informacion se guarda en el store global.
5. El store persiste la sesion en `AsyncStorage`.
6. `RootNavigator` detecta que ya existe sesion y entra al stack privado.

### Por que esta separado asi

- La pantalla no conoce como se guarda la sesion.
- El cliente HTTP no conoce la UI.
- La navegacion solo reacciona al estado autenticado o no autenticado.

---

## 7. Como funciona el cliente HTTP

### Archivos importantes

- `src/shared/config/api.config.ts`
- `src/shared/services/http/http-client.ts`

### Base URL actual

```ts
http://localhost:8000/api
```

### Clientes disponibles

- `publicHttpClient`: para endpoints publicos como login.
- `privateHttpClient`: para endpoints que requieren token.

### Que hace el cliente privado

- lee la sesion guardada
- extrae `accessToken`
- arma el header `Authorization`
- limpia la sesion si recibe `401`

### Importante sobre `localhost`

Si ejecutas la app en navegador, `localhost` normalmente funciona.
Si ejecutas la app en un telefono fisico, `localhost` apunta al propio telefono, no a tu PC.
En ese caso tendras que cambiar la base URL por la IP de tu maquina, por ejemplo:

```ts
http://192.168.1.20:8000/api
```

---

## 8. Como funciona el login actual

### Endpoint configurado

```text
POST /login
```

### Body esperado

```json
{
  "acc": "5",
  "password": "password123"
}
```

### Donde esta implementado

- `src/features/login/domain/entities/login-credentials.ts`
- `src/features/login/application/use-cases/login.ts`
- `src/features/login/infrastructure/services/auth-api.service.ts`
- `src/features/login/presentation/hooks/useLoginScreen.ts`
- `src/features/login/presentation/screens/LoginScreen.tsx`

### Flujo

- La pantalla recoge `acc` y `password`.
- El hook prepara y valida el formulario.
- El use case llama al servicio de infraestructura.
- El servicio usa `publicHttpClient`.
- Si el login es correcto, la sesion se guarda.

---

## 9. Como funciona Salones

### Endpoint configurado

```text
GET /halls-control
```

### Requiere autenticacion

Si, usa el token guardado en sesion.

### Donde esta implementado

- `src/features/salones/domain/entities/hall.ts`
- `src/features/salones/application/use-cases/get-halls.ts`
- `src/features/salones/infrastructure/services/halls-api.service.ts`
- `src/features/salones/presentation/hooks/useSalonesScreen.ts`
- `src/features/salones/presentation/screens/SalonesScreen.tsx`

### Flujo

- La pantalla se monta.
- El hook llama al caso de uso.
- El caso de uso llama al servicio API.
- El servicio usa `privateHttpClient`.
- Se renderiza loading, error o lista.

---

## 10. Como agregar una nueva funcionalidad

Supongamos que quieres crear una feature llamada `reservas`.

### Paso 1. Crear la estructura

```text
src/features/reservas/
  domain/
    entities/
  application/
    use-cases/
  infrastructure/
    services/
  presentation/
    hooks/
    screens/
    components/
```

### Paso 2. Crear la entidad de dominio

Ejemplo:

- `reservation.ts`

Aqui defines como luce el dato dentro de la app.

### Paso 3. Crear el servicio API

Ejemplo:

- `reservas-api.service.ts`

Aqui haces la llamada HTTP con `publicHttpClient` o `privateHttpClient`.

### Paso 4. Crear el caso de uso

Ejemplo:

- `get-reservations.ts`

Aqui encapsulas la accion que necesita la pantalla.

### Paso 5. Crear el hook de pantalla

Ejemplo:

- `useReservasScreen.ts`

Aqui manejas loading, error, refresco y cualquier otra logica de UI.

### Paso 6. Crear la pantalla

Ejemplo:

- `ReservasScreen.tsx`

La pantalla solo debe encargarse de pintar la UI con los datos del hook.

### Paso 7. Registrar la pantalla en navegacion

Debes tocar:

- `src/app/navigation/navigation.types.ts`
- `src/app/navigation/AppNavigator.tsx`
- la lista de accesos en `Home`, si quieres navegar hacia ella desde ahi

---

## 11. Regla practica para saber donde poner cada cosa

Usa esta regla simple:

- Si algo se usa en varias features, va en `shared`.
- Si algo solo pertenece a una feature, va dentro de esa feature.
- Si es UI, va en `presentation`.
- Si es llamada HTTP, va en `infrastructure`.
- Si es orquestacion del flujo, va en `application`.
- Si es un tipo o modelo del negocio, va en `domain`.

Ejemplos:

- Un boton reutilizable: `shared/components`
- Un input reutilizable: `shared/components`
- La peticion de login: `features/login/infrastructure`
- El tipo `Hall`: `features/salones/domain`
- El hook de `SalonesScreen`: `features/salones/presentation/hooks`

---

## 12. Buenas practicas para seguir creciendo

### 1. No mezcles logica de red dentro de la pantalla

Evita hacer `axios.get(...)` directamente en `Screen.tsx`.
Eso debe ir en `infrastructure` y `application`.

### 2. No metas todo en `shared`

`shared` es solo para cosas verdaderamente reutilizables.
No pongas ahi codigo que solo usa una feature.

### 3. Manten los hooks de pantalla pequenos

Los hooks deben encargarse de estado de UI, loading, error y llamadas al caso de uso.
No deberian contener demasiada logica de transformacion compleja.

### 4. Centraliza la configuracion

Base URL, storage keys y tema deben estar en `shared/config`, `shared/constants` y `shared/theme`.

### 5. Crea componentes reutilizables cuando notes repeticion

Si repites el mismo bloque visual en varias pantallas, subelo a `shared/components`.

### 6. Valida siempre con TypeScript

Antes de cerrar cambios:

```bash
npx tsc --noEmit
```

---

## 13. Siguiente camino recomendado

Si quieres seguir evolucionando este proyecto, el orden recomendado seria:

1. conectar `Socios` a su endpoint real
2. agregar manejo de errores mas consistente
3. agregar estados vacios y skeleton loading
4. crear una capa comun para respuestas API genericas
5. agregar variables de entorno para la base URL
6. separar mejor los modelos DTO del backend y los modelos internos de la app
7. incorporar tests en hooks, casos de uso y servicios

---

## 14. Resumen rapido

Este proyecto funciona asi:

- `app` organiza providers y navegacion
- `shared` concentra lo reutilizable
- `features` aisla cada modulo
- `login` crea y guarda la sesion
- `http-client` usa el token automaticamente en peticiones privadas
- `home` sirve como menu de navegacion
- `salones` ya consume un endpoint autenticado real

Si mantienes esa separacion, podras seguir creciendo sin perder orden.
