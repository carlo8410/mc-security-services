# mc-security-services

Servicio de seguridad para la gestión de tokens JWT, construido con TypeScript y siguiendo una arquitectura hexagonal.

## Descripción

Este proyecto proporciona una capa de abstracción para la creación y verificación de JSON Web Tokens (JWT). Utiliza la librería `jose` para la implementación subyacente y separa la lógica de negocio de la implementación concreta a través de puertos y adaptadores.

**Nota:** Este proyecto está actualmente en desarrollo. Algunas funcionalidades, como la verificación de tokens, aún no están implementadas.

## Arquitectura

El proyecto sigue un enfoque de **Arquitectura Hexagonal (Puertos y Adaptadores)** para desacoplar el núcleo de la aplicación de las dependencias externas.

-   **`src/domain`**: Contiene la lógica de negocio y las interfaces (puertos).
    -   `port/ITokenProvider.ts`: Define la interfaz `ITokenProider` que establece el contrato para los proveedores de tokens.
-   **`src/infrastructure`**: Contiene las implementaciones concretas de los puertos (adaptadores).
    -   `JoseProviderToken.ts`: Una implementación de `ITokenProider` que utiliza la librería `jose` para manejar las operaciones de JWT.

## Instalación

1.  Clona el repositorio:
    ```bash
    git clone https://github.com/carlo8410/mc-security-services.git
    ```
2.  Navega al directorio del proyecto:
    ```bash
    cd mc-security-services
    ```
3.  Instala las dependencias:
    ```bash
    npm install
    ```

## Configuración

El proveedor de tokens (`JoseProviderToken`) requiere una variable de entorno para firmar los tokens de forma segura. Debes crear un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```
JWT_SECRET=tu_secreto_super_secreto
```

Si no se proporciona, se utilizará un valor por defecto (`secret`), pero esto no es seguro para producción.

## API

### ITokenProider

La interfaz principal del servicio, define los siguientes métodos:

-   `signAccessToken(payload: ITokenPayload): Promise<string>`: Firma un token de acceso.
-   `signRefreshToken(payload: ITokenPayload): string`: Firma un token de refresco.
-   `verifyAccessToken(token: string): Promise<ITokenPayload>`: Verifica un token de acceso. **(No implementado)**

### ITokenPayload

La estructura del payload para los tokens:

```typescript
interface ITokenPayload {
  userId: string;
  rolss: string[]; // Nota: 'rolss' contiene un error tipográfico, debería ser 'roles'.
}
```
## Scripts Disponibles

-   `npm run lint`: Ejecuta ESLint para analizar el código en busca de errores y problemas de estilo.
-   `npm run format`: Ejecuta Prettier para formatear automáticamente el código.
-   `npm test`: Actualmente no hay tests configurados.
