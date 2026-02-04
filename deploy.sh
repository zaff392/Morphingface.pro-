#!/bin/bash

# 🚀 Script d'Aide pour Déploiement GitHub
# Face Morphing Studio

set -e  # Stop on any error

echo "🎭 Face Morphing Studio - Script d'Aide GitHub"
echo "================================================"

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Fonctions d'aide
show_help() {
    echo -e "${BLUE}Commandes disponibles:${NC}"
    echo ""
    echo -e "  ${GREEN}./deploy.sh help${NC}          - Afficher cette aide"
    echo -e "  ${GREEN}./deploy.sh setup${NC}         - Configurer remote Git"
    echo -e "  ${GREEN}./deploy.sh push${NC}          - Pousser sur GitHub"
    echo -e "  ${GREEN}./deploy.sh status${NC}        - Vérifier le statut Git"
    echo -e "  ${GREEN}./deploy.sh clean${NC}         - Nettoyer et réinitialiser"
    echo ""
    echo -e "${YELLOW}Exemple d'utilisation:${NC}"
    echo "  ./deploy.sh setup"
    echo "  ./deploy.sh push"
}

check_status() {
    echo -e "${BLUE}=== Statut Git ===${NC}"
    echo ""
    
    # Branch actuelle
    echo -e "📍 Branch actuelle: ${GREEN}$(git branch --show-current)${NC}"
    
    # Dernier commit
    echo -e "📝 Dernier commit:"
    git log -1 --oneline
    
    # Modifications
    echo ""
    if [ -n "$(git status --porcelain)" ]; then
        echo -e "${YELLOW}⚠️  Modifications non commitées:${NC}"
        git status --short
    else
        echo -e "${GREEN}✅ Tout est commité${NC}"
    fi
    
    # Remotes
    echo ""
    echo -e "🌍 Remotes:"
    if git remote get-url origin &>/dev/null; then
        echo -e "  ${GREEN}origin:${NC} $(git remote get-url origin)"
    else
        echo -e "  ${YELLOW}⚠️  Pas de remote 'origin' configuré${NC}"
        echo ""
        echo "  Configurez le remote avec: ${GREEN}./deploy.sh setup${NC}"
    fi
}

setup_remote() {
    echo -e "${BLUE}=== Configuration du Remote Git ===${NC}"
    echo ""
    
    # Demander le nom d'utilisateur GitHub
    read -p "👤 Votre nom d'utilisateur GitHub: " github_username
    
    if [ -z "$github_username" ]; then
        echo -e "${YELLOW}⚠️  Nom d'utilisateur requis${NC}"
        exit 1
    fi
    
    # Configurer le remote
    remote_url="https://github.com/${github_username}/face-morphing-studio.git"
    
    echo -e "Configuration du remote origin vers:"
    echo -e "${GREEN}$remote_url${NC}"
    
    # Supprimer l'ancien remote s'il existe
    if git remote get-url origin &>/dev/null; then
        git remote remove origin
    fi
    
    # Ajouter le nouveau remote
    git remote add origin $remote_url
    
    echo ""
    echo -e "${GREEN}✅ Remote configuré avec succès !${NC}"
    echo ""
    echo "Vous pouvez maintenant pousser avec: ${GREEN}./deploy.sh push${NC}"
}

push_to_github() {
    echo -e "${BLUE}=== Push sur GitHub ===${NC}"
    echo ""
    
    # Vérifier si le remote existe
    if ! git remote get-url origin &>/dev/null; then
        echo -e "${YELLOW}⚠️  Remote 'origin' non configuré${NC}"
        echo ""
        echo "Configurez d'abord le remote avec: ${GREEN}./deploy.sh setup${NC}"
        exit 1
    fi
    
    # Vérifier s'il y a des modifications non commitées
    if [ -n "$(git status --porcelain)" ]; then
        echo -e "${YELLOW}⚠️  Modifications non commitées détectées${NC}"
        echo ""
        read -p "Voulez-vous les commiter maintenant ? (y/n): " commit_now
        
        if [ "$commit_now" = "y" ] || [ "$commit_now" = "Y" ]; then
            read -p "Message de commit: " commit_message
            
            if [ -z "$commit_message" ]; then
                commit_message="Update before push"
            fi
            
            git add -A
            git commit -m "$commit_message"
            echo -e "${GREEN}✅ Modifications commitées${NC}"
        else
            echo -e "${YELLOW}⏭️  Annulé. Committez d'abord les modifications.${NC}"
            exit 1
        fi
    fi
    
    # Pousser
    echo -e "🚀 Poussage sur GitHub..."
    if git push origin $(git branch --show-current); then
        echo ""
        echo -e "${GREEN}✅ Push réussi !${NC}"
        echo ""
        echo "🌍 Repository accessible à:"
        echo -e "${GREEN}$(git remote get-url origin)${NC}"
    else
        echo -e "${YELLOW}❌ Push échoué${NC}"
        echo ""
        echo -e "Vérifiez:"
        echo "1. Vos identifiants GitHub"
        echo "2. Votre connexion internet"
        echo "3. Les permissions du repository"
        exit 1
    fi
}

clean_reset() {
    echo -e "${YELLOW}⚠️  ⚠️  Attention: Cela va supprimer toutes les modifications non commitées !${NC}"
    echo ""
    read -p "Continuer ? (y/n): " confirm
    
    if [ "$confirm" != "y" ] && [ "$confirm" != "Y" ]; then
        echo "Annulé."
        exit 0
    fi
    
    echo -e "${BLUE}=== Nettoyage et Réinitialisation ===${NC}"
    echo ""
    
    # Nettoyer les caches
    echo "🧹 Nettoyage des caches..."
    rm -rf .next node_modules/.turbo node_modules/.cache
    
    echo -e "${GREEN}✅ Caches nettoyés${NC}"
    echo ""
    echo -e "${GREEN}✅ Réinitialisation terminée${NC}"
    echo "Relancez le serveur de développement avec: ${BLUE}bun run dev${NC}"
}

# Routeur de commandes
case "${1:-help}" in
    help)
        show_help
        ;;
    status)
        check_status
        ;;
    setup)
        setup_remote
        ;;
    push)
        push_to_github
        ;;
    clean)
        clean_reset
        ;;
    *)
        echo -e "${YELLOW}❌ Commande inconnue: ${1}${NC}"
        echo ""
        show_help
        exit 1
        ;;
esac
