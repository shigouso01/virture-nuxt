# Virture




## Gestor de dependencias

Este proyecto utiliza [pnpm](https://pnpm.io/) como gestor de paquetes por las siguientes razones:

- Mejor rendimiento y eficiencia en el uso del espacio en disco
- Manejo más estricto de dependencias
- Instalación más rápida de paquetes

### Instalación de pnpm

```bash
npm install -g pnpm
```


## Setup

Make sure to install dependencies:

```bash
pnpm install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
pnpm dev
```

Locally preview production build:

```bash
pnpm preview
```

## Husky

Husky es una herramienta que nos permite configurar Git hooks para automatizar tareas antes de realizar commits o pushes. En este proyecto se utiliza para:

- Verificar el formato del código antes de cada commit
- Ejecutar tests antes de cada push
- Asegurar que el código cumple con los estándares definidos

## Conventional Commits

Seguimos el estándar de [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) para mantener un historial de commits consistente y semántico.

### Formato

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Tipos de commits

- `feat`: Nueva característica
- `fix`: Corrección de errores
- `docs`: Cambios en la documentación
- `style`: Cambios que no afectan el significado del código
- `refactor`: Cambios que no arreglan errores ni añaden funcionalidades
- `perf`: Cambios que mejoran el rendimiento
- `test`: Añadir o corregir tests
- `chore`: Cambios en el proceso de build o herramientas auxiliares

### Scope

Como sugerencia el scope debe de ser el nombre del moduo, por ejemplo: 
`auth`, `leads`, `users`, `brokers`, `dashboard`, `documents`, `home`.


### Ejemplo

```bash
# Con scope del módulo
feat(auth): implementa autenticación con Google

# Sin scope (también válido)
feat: implementa nueva funcionalidad

- Añade botón de login con Google
- Implementa flujo de autenticación
- Añade manejo de tokens
```

## Extensiones recomendadas

Para una mejor experiencia de desarrollo, se recomienda instalar las siguientes extensiones en VS Code:

### Tailwind CSS IntelliSense

- Autocompletado de clases de Tailwind
- Resaltado de sintaxis
- Linting de clases

### ESLint

- Detección de errores
- Enfoque en problemas de código
- Aplicación de mejores prácticas

## Estructura del proyecto

La estructura está basada en la recomendación oficial de [Nuxt](https://nuxt.com/docs/guide/directory-structure/app) y los [Layers](https://nuxt.com/docs/getting-started/layers) para seguir una arquitectura modular basada en Domain Driven Design (DDD).

### Capas de la aplicación
```
├── layers/
│   ├── leads/          # Módulo de leads
│   ├── auth/           # Módulo de autenticación
│   ├── users/          # Módulo de gestión de usuarios
```

### Estructura de cada modulo
```
├── components/         # Componentes específicos del dominio
├── composables/        # Lógica reutilizable
├── pages/             # Rutas y vistas
├── stores/            # Estado global del módulo
├── types/             # Definiciones de tipos TypeScript
└── utils/             # Utilidades específicas del módulo
```

## Dependencias principales

### Nuxt UI
- [Documentación oficial](https://ui.nuxt.com/getting-started)
- Sistema de componentes UI basado en Tailwind CSS
- Componentes predefinidos y personalizables
- Temas y estilos consistentes

### Iconos
- [Documentación de iconos](https://ui.nuxt.com/getting-started/icons/nuxt)
- Integración con Nuxt Icon
- Soporte para múltiples sets de iconos
- Optimización automática de iconos

### Internacionalización
- [Documentación de i18n](https://ui.nuxt.com/getting-started/i18n/nuxt)
- Soporte multiidioma
- Traducciones dinámicas
- Formateo de fechas y números según la localización

## Estrategia de Ramificación

Para mantener un desarrollo organizado y colaborativo, seguimos una estrategia de ramificación modular basada en Domain Driven Design, completamente integrada con Husky y Conventional Commits.

### Estructura de Ramas

```
main (producción)
├── dev (desarrollo principal)
    ├── feature/auth (módulo de autenticación)
    │   ├── task/auth/login-form
    │   ├── task/auth/register-form
    │   └── task/auth/password-reset
    ├── feature/leads (módulo de leads)
    │   ├── task/leads/lead-form
    │   ├── task/leads/lead-list
    │   └── task/leads/lead-details
    └── feature/users (módulo de usuarios)
        ├── task/users/user-profile
        └── task/users/user-management
```

### Convención de Nomenclatura

- **Ramas de módulos**: `feature/{modulo}` (ej: `feature/auth`)
- **Ramas de tareas**: `task/{modulo}/{funcionalidad}` (ej: `task/auth/login-form`)
- **Hotfixes**: `hotfix/{descripcion}` (ej: `hotfix/auth-bug`)
- **Releases**: `release/{version}` (ej: `release/v1.0.0`)

### Flujo de Trabajo

1. **Desarrollo de tareas**: `task/{modulo}/{funcionalidad}` → `feature/{modulo}`
2. **Integración de módulos**: `feature/{modulo}` → `dev`
3. **Release a producción**: `dev` → `main`

### Herramientas de Automatización

- **Script de creación de ramas**: `./scripts/create-branch.sh`
- **Validación automática**: GitHub Actions valida nomenclatura y commits
- **Protección de ramas**: Configuración automática de reglas
- **Git hooks**: Husky valida formato de commits y código

### Uso del Script de Creación de Ramas

```bash
# Crear rama de módulo
./scripts/create-branch.sh feature auth

# Crear rama de tarea
./scripts/create-branch.sh task auth login-form

# Crear hotfix
./scripts/create-branch.sh hotfix auth-bug

# Ver ayuda
./scripts/create-branch.sh --help
```

Para más detalles, consulta el archivo [BRANCH_STRATEGY.md](./BRANCH_STRATEGY.md).