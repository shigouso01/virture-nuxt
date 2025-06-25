# Estrategia de Ramificación - Virture

## Visión General

Esta estrategia de ramificación está diseñada para permitir que múltiples equipos colaboren de manera organizada en el desarrollo de Virture, minimizando conflictos y manteniendo un flujo de trabajo eficiente. La estrategia está completamente integrada con la configuración existente de Husky y Conventional Commits.

## Estructura de Ramas

### Ramas Principales

```
main (producción)
├── dev (desarrollo principal)
    ├── feature/auth (módulo de autenticación)
    │   ├── task/auth/login-form
    ├── feature/users (módulo de usuarios)
    │   └── task/users/role-permissions
```

## Convención de Nomenclatura

### Ramas de Módulos (Feature Branches)
```
feature/{modulo}
```

**Ejemplos de módulos:**
- `auth` - Módulo de autenticación
- `users` - Módulo de usuarios

### Ramas de Tareas (Task Branches)
```
task/{modulo}/{funcionalidad-especifica}
```

**Ejemplos para Auth:**
- `task/auth/login-form` - Formulario de login
- `task/auth/register-form` - Formulario de registro
- `task/auth/password-reset` - Recuperación de contraseña
- `task/auth/social-login` - Login con redes sociales
- `task/auth/two-factor-auth` - Autenticación de dos factores
- `task/auth/session-management` - Gestión de sesiones

**Ejemplos para Users:**
- `task/users/user-profile` - Perfil de usuario
- `task/users/user-management` - Gestión de usuarios
- `task/users/role-permissions` - Roles y permisos
- `task/users/user-settings` - Configuraciones de usuario

## Conventional Commits Integrado

La estrategia está completamente integrada con la configuración de Conventional Commits existente. Todos los commits deben seguir el formato:

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Tipos de Commits Válidos

- `feat` - Nueva característica
- `fix` - Corrección de errores
- `docs` - Cambios en la documentación
- `style` - Cambios que no afectan el significado del código
- `refactor` - Cambios que no arreglan errores ni añaden funcionalidades
- `perf` - Cambios que mejoran el rendimiento
- `test` - Añadir o corregir tests
- `chore` - Cambios en el proceso de build o herramientas auxiliares
- `ci` - Cambios en CI/CD
- `build` - Cambios en build
- `revert` - Revertir commits

### Scopes Flexibles

**Ejemplos de scopes por módulos:**
- `auth`, `leads`, `users`, `brokers`, `dashboard`, `documents`, `home`


### Ejemplos de Commits

```bash
# Commits específicos del módulo
feat(auth): implementa formulario de login básico
fix(leads): corrige validación de email en formulario
test(users): añade tests para gestión de perfiles

# Commits sin scope (también válidos)
feat: implementa nueva funcionalidad
fix: corrige bug general
chore: actualiza configuración
```

## Flujo de Trabajo

### 1. Desarrollo de Tareas

1. **Crear rama de tarea desde la rama del módulo:**
   ```bash
   # Usando el script automatizado
   ./scripts/create-branch.sh task auth login-form
   
   # O manualmente
   git checkout feature/auth
   git pull origin feature/auth
   git checkout -b task/auth/login-form
   ```

2. **Desarrollar la funcionalidad:**
   - Hacer commits frecuentes con mensajes descriptivos
   - Seguir el estándar de Conventional Commits
   - Mantener la rama actualizada con la rama del módulo

3. **Crear Pull Request:**
   - PR de `task/auth/login-form` → `feature/auth`
   - Incluir descripción detallada de los cambios
   - Solicitar review de al menos un miembro del equipo

### 2. Integración de Módulos

1. **Cuando un módulo esté completo:**
   - Crear PR de `feature/auth` → `dev`
   - Incluir documentación de la API del módulo
   - Solicitar review del equipo de arquitectura

2. **Testing de integración:**
   - Ejecutar tests completos en la rama `dev`
   - Verificar que no hay conflictos entre módulos
   - Validar que la funcionalidad funciona correctamente

### 3. Release a Producción

1. **Preparar release:**
   ```bash
   ./scripts/create-branch.sh release v1.0.0
   ```

2. **Testing final:**
   - Ejecutar suite completa de tests
   - Testing de integración
   - Validación de performance

3. **Merge a main:**
   - PR de `release/v1.0.0` → `main`
   - Crear tag de versión
   - Deploy a producción

## Reglas y Mejores Prácticas

### Reglas de Nomenclatura
- Usar kebab-case para nombres de ramas
- Ser descriptivo pero conciso
- Incluir el módulo en el nombre de la tarea
- Evitar caracteres especiales excepto guiones

### Commits (Validación Automática)
- **Obligatorio**: Seguir el estándar de Conventional Commits
- **Validación automática**: Husky + commitlint validan el formato
- Ejemplo: `feat(auth): implementa formulario de login`

### Pull Requests
- Título descriptivo que incluya el módulo y funcionalidad
- Descripción detallada de los cambios (mínimo 10 caracteres)
- Lista de tareas completadas
- Screenshots o GIFs para cambios de UI
- Referencia a issues relacionados

### Reviews
- Al menos un review por PR de tarea
- Dos reviews para PRs de módulo a dev
- Review obligatorio del equipo de arquitectura para cambios estructurales

## Configuración de Protección de Ramas

### Rama `main`
- ✅ Requerir pull request antes de merge
- ✅ Requerir reviews aprobados (2)
- ✅ Requerir status checks (lint, test, build)
- ✅ Restringir pushes que creen ramas que coincidan con `main`

### Rama `dev`
- ✅ Requerir pull request antes de merge
- ✅ Requerir reviews aprobados (1)
- ✅ Requerir status checks (lint, test, build)
- ✅ Restringir pushes directos

### Ramas `feature/*`
- ✅ Requerir pull request antes de merge
- ✅ Requerir reviews aprobados (1)
- ✅ Restringir pushes directos

## Automatización Integrada

### Husky Hooks (Ya Configurados)
- **Pre-commit**: `pnpm lint` - Linting automático
- **Commit-msg**: `pnpm dlx commitlint --edit $1`