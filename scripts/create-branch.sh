#!/bin/bash

# Script para crear ramas siguiendo la estrategia de ramificación de Virture
# Uso: ./scripts/create-branch.sh [tipo] [modulo] [funcionalidad]

set -e

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
NC='\033[0m' # No Color

# Función para mostrar ayuda
show_help() {
    echo -e "${BLUE}🌿 Script para crear ramas siguiendo la estrategia de Virture${NC}"
    echo ""
    echo "Uso: $0 [tipo] [modulo] [funcionalidad]"
    echo ""
    echo -e "${PURPLE}Tipos de rama:${NC}"
    echo "  feature  - Rama de módulo (ej: feature/auth)"
    echo "  task     - Rama de tarea (ej: task/auth/login-form)"
    echo "  hotfix   - Rama de corrección urgente (ej: hotfix/auth-bug)"
    echo "  release  - Rama de release (ej: release/v1.0.0)"
    echo "  chore    - Rama de mantenimiento (ej: chore/update-deps)"
    echo ""
    echo -e "${PURPLE}Módulos disponibles:${NC}"
    echo "  Cualquier nombre de módulo (ej: auth, leads, users, etc.)"
    echo ""
    echo -e "${PURPLE}Ejemplos de uso:${NC}"
    echo "  $0 feature auth"
    echo "  $0 task auth login-form"
    echo "  $0 hotfix auth-bug"
    echo "  $0 release v1.0.0"
    echo "  $0 chore update-deps"
    echo ""
    echo -e "${YELLOW}💡 Tip: Los commits en esta rama deberán seguir el formato:${NC}"
    echo "  feat(auth): implementa formulario de login"
    echo "  fix(leads): corrige validación de email"
    echo "  docs(users): actualiza documentación de API"
}

# Función para validar módulo
validate_module() {
    # Ya no validamos módulos específicos, permitimos cualquier módulo
    return 0
}

# Función para crear nombre de rama
create_branch_name() {
    local type=$1
    local module=$2
    local functionality=$3
    
    case $type in
        "feature")
            echo "feature/$module"
            ;;
        "task")
            if [[ -z "$functionality" ]]; then
                echo -e "${RED}❌ Error: Para ramas de tarea, debes especificar la funcionalidad${NC}"
                echo -e "${YELLOW}Ejemplo: $0 task auth login-form${NC}"
                exit 1
            fi
            echo "task/$module/$functionality"
            ;;
        "hotfix")
            if [[ -z "$module" ]]; then
                echo -e "${RED}❌ Error: Para hotfixes, debes especificar la descripción${NC}"
                echo -e "${YELLOW}Ejemplo: $0 hotfix auth-bug${NC}"
                exit 1
            fi
            echo "hotfix/$module"
            ;;
        "release")
            if [[ -z "$module" ]]; then
                echo -e "${RED}❌ Error: Para releases, debes especificar la versión${NC}"
                echo -e "${YELLOW}Ejemplo: $0 release v1.0.0${NC}"
                exit 1
            fi
            echo "release/$module"
            ;;
        "chore")
            if [[ -z "$module" ]]; then
                echo -e "${RED}❌ Error: Para chores, debes especificar la descripción${NC}"
                echo -e "${YELLOW}Ejemplo: $0 chore update-deps${NC}"
                exit 1
            fi
            echo "chore/$module"
            ;;
        *)
            echo -e "${RED}❌ Error: Tipo de rama '$type' no válido${NC}"
            show_help
            exit 1
            ;;
    esac
}

# Función para obtener rama base
get_base_branch() {
    local type=$1
    local module=$2
    
    case $type in
        "feature")
            echo "dev"
            ;;
        "task")
            echo "feature/$module"
            ;;
        "hotfix")
            echo "main"
            ;;
        "release")
            echo "dev"
            ;;
        "chore")
            echo "dev"
            ;;
        *)
            echo "dev"
            ;;
    esac
}

# Función para mostrar ejemplos de commits
show_commit_examples() {
    local module=$1
    local functionality=$2
    
    echo -e "${PURPLE}📝 Ejemplos de commits para esta rama:${NC}"
    echo ""
    
    case $type in
        "feature"|"task")
            echo "  feat($module): implementa $functionality"
            echo "  fix($module): corrige bug en $functionality"
            echo "  refactor($module): mejora implementación de $functionality"
            echo "  test($module): añade tests para $functionality"
            echo "  docs($module): actualiza documentación de $functionality"
            echo ""
            echo "  # También puedes usar otros scopes o sin scope:"
            echo "  feat(ui): mejora diseño del formulario"
            echo "  fix(api): corrige endpoint de autenticación"
            echo "  chore(deps): actualiza dependencias"
            echo "  feat: implementa nueva funcionalidad"
            ;;
        "hotfix")
            echo "  fix($module): corrige $functionality"
            echo "  test($module): añade tests para $functionality"
            echo ""
            echo "  # También puedes usar otros scopes o sin scope:"
            echo "  fix(api): corrige error crítico"
            echo "  fix(ui): corrige problema de renderizado"
            echo "  fix: corrige bug general"
            ;;
        "release")
            echo "  chore(release): prepara release $functionality"
            echo "  docs(release): actualiza changelog para $functionality"
            ;;
        "chore")
            echo "  chore($module): $functionality"
            echo "  chore(deps): actualiza dependencias"
            echo "  chore(build): optimiza configuración"
            ;;
    esac
    echo ""
}

# Función principal
main() {
    # Verificar argumentos
    if [[ $# -eq 0 ]] || [[ "$1" == "-h" ]] || [[ "$1" == "--help" ]]; then
        show_help
        exit 0
    fi
    
    if [[ $# -lt 2 ]]; then
        echo -e "${RED}❌ Error: Faltan argumentos${NC}"
        show_help
        exit 1
    fi
    
    local type=$1
    local module=$2
    local functionality=$3
    
    # Validar tipo de rama
    case $type in
        "feature"|"task"|"hotfix"|"release"|"chore")
            ;;
        *)
            echo -e "${RED}❌ Error: Tipo de rama '$type' no válido${NC}"
            show_help
            exit 1
            ;;
    esac
    
    # Validar módulo para tipos que lo requieren
    if [[ "$type" == "feature" || "$type" == "task" ]]; then
        if ! validate_module "$module"; then
            echo -e "${RED}❌ Error: Módulo '$module' no válido${NC}"
            echo -e "${YELLOW}Puedes usar cualquier nombre de módulo descriptivo${NC}"
            exit 1
        fi
    fi
    
    # Crear nombre de rama
    local branch_name=$(create_branch_name "$type" "$module" "$functionality")
    local base_branch=$(get_base_branch "$type" "$module")
    
    echo -e "${BLUE}🌿 Creando rama: ${GREEN}$branch_name${NC}"
    echo -e "${BLUE}📍 Desde rama base: ${GREEN}$base_branch${NC}"
    echo ""
    
    # Verificar que estamos en una rama limpia
    if [[ -n $(git status --porcelain) ]]; then
        echo -e "${YELLOW}⚠️  Advertencia: Tienes cambios sin commitear${NC}"
        echo "¿Quieres continuar de todas formas? (y/N)"
        read -r response
        if [[ ! "$response" =~ ^[Yy]$ ]]; then
            echo "❌ Operación cancelada"
            exit 0
        fi
    fi
    
    # Actualizar rama base
    echo -e "${BLUE}🔄 Actualizando rama base...${NC}"
    git fetch origin
    git checkout "$base_branch"
    git pull origin "$base_branch"
    
    # Crear nueva rama
    echo -e "${BLUE}✨ Creando nueva rama...${NC}"
    git checkout -b "$branch_name"
    
    echo -e "${GREEN}✅ ¡Rama creada exitosamente!${NC}"
    echo -e "${BLUE}📍 Rama actual: ${GREEN}$(git branch --show-current)${NC}"
    echo ""
    
    # Mostrar ejemplos de commits
    show_commit_examples "$module" "$functionality"
    
    echo -e "${YELLOW}🚀 Próximos pasos:${NC}"
    echo "1. Desarrollar tu funcionalidad"
    echo "2. Hacer commits siguiendo Conventional Commits"
    echo "3. Push: git push origin $branch_name"
    echo "4. Crear Pull Request hacia $base_branch"
    echo ""
    echo -e "${PURPLE}💡 Tip: Puedes usar cualquier scope descriptivo en tus commits${NC}"
    echo "   Ejemplos: feat($module): implementa $functionality"
    echo "            feat(ui): mejora diseño del formulario"
    echo "            feat: implementa nueva funcionalidad"
    echo "            fix: corrige bug general"
}

# Ejecutar función principal
main "$@" 