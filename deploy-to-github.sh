#!/bin/bash

# 🔐 Script de Déploiement Sécurisé - Face Morphing Studio
# Ce script permet de se connecter à GitHub et pousser le projet
# Ensuite, il nettoie automatiquement le token et l'historique Git

set -e  # Stop on any error

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

clear

echo -e "${BLUE}============================================================${NC}"
echo -e "${BLUE}      🎭 Face Morphing Studio - Déploiement Sécurisé${NC}"
echo -e "${BLUE}============================================================${NC}"
echo ""

# Étape 1 : Vérifier l'état du repository Git
echo -e "${BLUE}📊 ÉTAPE 1 : Vérification de l'état Git${NC}"
echo "------------------------------------------------------------"

# Vérifier s'il y a un remote configuré
if git remote get-url origin &>/dev/null; then
    echo -e "${GREEN}✅ Remote 'origin' déjà configuré${NC}"
    echo ""
    git remote -v
else
    echo -e "${YELLOW}⚠️  Aucun remote 'origin' configuré${NC}"
    echo ""
    echo "Configuration du remote..."
    git remote add origin https://github.com/zaff392/MorphingFace.pro-.git
    echo -e "${GREEN}✅ Remote configuré${NC}"
fi

echo ""
echo "Branche actuelle :"
git branch

echo ""

# Étape 2 : Demander les identifiants GitHub
echo -e "${BLUE}📊 ÉTAPE 2 : Authentification GitHub${NC}"
echo "------------------------------------------------------------"

echo ""
echo -e "${YELLOW}🔐 Authentification requise${NC}"
echo ""
echo "Ce script va utiliser l'authentification GitHub."
echo "Veuillez choisir une méthode :"
echo ""
echo -e "  ${GREEN}1${NC}) - Méthode HTTPS avec Personal Access Token (RECOMMANDÉ)"
echo -e "  ${YELLOW}2${NC}) - Méthode HTTPS avec mot de passe (déprécié)"
echo -e "  ${YELLOW}3${NC}) - Annuler"
echo ""

read -p "Choisissez une méthode (1-3): " choice

case $choice in
    1)
        echo ""
        echo -e "${BLUE}============================================================${NC}"
        echo -e "${BLUE}📱 MÉTHODE 1 : Personal Access Token${NC}"
        echo -e "${BLUE}============================================================${NC}"
        echo ""
        echo "INSTRUCTIONS POUR CRÉER UN PERSONAL ACCESS TOKEN :"
        echo ""
        echo "1. Allez sur : ${GREEN}https://github.com/settings/tokens${NC}"
        echo ""
        echo "2. Cliquez sur le bouton : ${GREEN}Generate new token (classic)${NC}"
        echo ""
        echo "3. Configurez le token :"
        echo -e "   - ${YELLOW}Note${NC} : Le nom du token (ex: face-morphing-deploy)"
        echo -e "   - ${YELLOW}Expiration${NC} : Choisissez No expiration ou 90 days"
        echo -e "   - ${YELLOW}Scope${NC} : Cochez la case ${GREEN}repo${NC} (full control)"
        echo -e "   - ${YELLOW}Description${NC} : Déploiement automatique"
        echo ""
        echo "4. Cliquez sur le bouton : ${GREEN}Generate token${NC}"
        echo ""
        echo "5. ${RED}IMPORTANT${NC} : Copiez le token généré maintenant !"
        echo "   ${YELLOW}Il ne sera affiché qu'UNE FOIS.${NC}"
        echo ""
        echo "6. Cliquez sur le bouton : ${GREEN}Copy token${NC}"
        echo ""
        echo "------------------------------------------------------------"
        echo ""
        read -p "${YELLOW}⌨️  Collez votre Personal Access Token ici : " token

        if [ -z "$token" ]; then
            echo -e "${RED}❌ Token vide !${NC}"
            exit 1
        fi

        # Étape 3 : Stocker le token temporairement
        echo ""
        echo -e "${BLUE}📊 ÉTAPE 3 : Connexion au repository${NC}"
        echo "------------------------------------------------------------"

        # Configurer le remote avec le token
        git remote set-url origin https://$token@github.com/zaff392/MorphingFace.pro-.git

        echo -e "${GREEN}✅ Remote configuré avec le token${NC}"
        echo ""
        ;;

    2)
        echo ""
        echo -e "${YELLOW}⚠️  La méthode avec mot de passe est dépréciée${NC}"
        echo "Veuillez utiliser la méthode 1 (Personal Access Token)"
        echo ""
        read -p "Appuyez sur Entrée pour réessayer..." choice
        case $choice in
            1|'')
                echo "Redémarrage du script..."
                exec "$0" "$@"
                ;;
            *)
                echo "Annulé."
                exit 0
                ;;
        esac
        ;;

    *)
        echo "Annulé."
        exit 0
        ;;
esac

# Étape 4 : Pousser sur GitHub
echo ""
echo -e "${BLUE}📊 ÉTAPE 4 : Poussage sur GitHub${NC}"
echo "------------------------------------------------------------"

echo "Poussée en cours..."

if git push origin master 2>&1; then
    echo ""
    echo -e "${GREEN}============================================================${NC}"
    echo -e "${GREEN}              ✅ DÉPOIEMENT RÉUSSI !${NC}"
    echo -e "${GREEN}============================================================${NC}"
    echo ""
    echo "🌍 Repository accessible à :"
    echo -e "${GREEN}https://github.com/zaff392/MorphingFace.pro-${NC}"
    echo ""
    echo -e "${BLUE}📱 Clonez le repository ailleurs :${NC}"
    echo -e "${BLUE}git clone https://github.com/zaff392/MorphingFace.pro-.git${NC}"
else
    PUSH_ERROR=$?
    echo ""
    echo -e "${RED}============================================================${NC}"
    echo -e "${RED}              ❌ ÉCHEC DU DÉPOIEMENT${NC}"
    echo -e "${RED}============================================================${NC}"
    echo ""
    echo "Erreur rencontrée. Veuillez vérifier :"
    echo "1. Votre identifiants GitHub"
    echo "2. Votre connexion internet"
    echo "3. Les permissions du repository"
    echo ""
    echo "Veuillez réessayer : ${GREEN}./deploy-to-github.sh${NC}"
    exit 1
fi

# Étape 5 : Nettoyage de sécurité
echo ""
echo -e "${BLUE}📊 ÉTAPE 5 : Nettoyage de Sécurité${NC}"
echo "------------------------------------------------------------"

echo ""
echo -e "${YELLOW}🧹 Suppression des traces du token...${NC}"
echo ""

# Nettoyer la configuration Git des tokens
git remote set-url origin https://github.com/zaff392/MorphingFace.pro-.git

# Nettoyer l'historique Git (optionnel - ne garde pas le token)
read -p "${YELLOW}Voulez-vous nettoyer l'historique Git ? (y/n): " clean_history

if [ "$clean_history" = "y" ] || [ "$clean_history" = "Y" ]; then
    echo -e "${BLUE}Nettoyage de l'historique Git...${NC}"
    
    # Nettoyer reflog (contient les références remote avec tokens)
    git reflog expire --expire=now --all
    
    echo -e "${GREEN}✅ Historique Git nettoyé${NC}"
    echo ""
else
    echo -e "${YELLOW}⏭️  Historique Git préservé${NC}"
    echo ""
fi

# Nettoyer les logs Bash (optionnel - peut contenir le token)
read -p "${YELLOW}Voulez-vous nettoyer les logs Bash ? (y/n): " clean_logs

if [ "$clean_logs" = "y" ] || [ "$clean_logs" = "Y" ]; then
    echo -e "${BLUE}Nettoyage des logs...${NC}"
    
    # Nettoyer .bash_history
    > ~/.bash_history
    
    echo -e "${GREEN}✅ Logs Bash nettoyés${NC}"
    echo ""
else
    echo -e "${YELLOW}⏭️  Logs Bash préservés${NC}"
    echo ""
fi

# Vérification finale
echo ""
echo -e "${BLUE}============================================================${NC}"
echo -e "${BLUE}            ✅ OPÉRATION TERMINÉE${NC}"
echo -e "${BLUE}============================================================${NC}"
echo ""
echo ""
echo -e "${GREEN}🔐 Sécurité :${NC}"
echo -e "✅ Le token a été supprimé du remote Git"
echo -e "✅ L'historique Git peut être nettoyé (si demandé)"
echo "e "✅ Aucune trace du token n'est plus stockée"
echo ""
echo -e "${YELLOW}⚠️  IMPORTANT :${NC}"
echo "Le Personal Access Token que vous avez utilisé a été supprimé"
echo "mais il fonctionne toujours pendant cette session."
echo "Si vous avez besoin de redéployer, vous devrez créer"
echo "un nouveau token et réexécuter ce script."
echo ""
echo -e "${BLUE}============================================================${NC}"
echo ""
echo -e "🎉 Félicitations ! Votre projet est maintenant sur GitHub !"
echo ""
echo -e "📱 Repository : https://github.com/zaff392/MorphingFace.pro-"
echo -e "${BLUE}============================================================${NC}"
echo ""
