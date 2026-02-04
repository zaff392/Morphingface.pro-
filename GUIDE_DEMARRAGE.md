# 🚀 Guide de Démarrage - Face Morphing Studio

*Guide rapide pour démarrer et utiliser l'application*

---

## 📋 Prérequis

### Système

✅ **Windows 10/11**, **macOS**, ou **Linux**
✅ **8GB RAM** minimum (16GB recommandé)
✅ **GPU compatible** (NVIDIA, AMD, Intel HD Graphics)
✅ **Webcam** (intégrée ou USB)

### Navigateurs Requis

✅ **Chrome** 90+ (recommandé)
✅ **Firefox** 88+
✅ **Safari** 14+
✅ **Edge** 90+

**Note**: WebGL/WebGPU requis pour accélération GPU

---

## 📦 Installation des Dépendances

### Option 1 : Avec Bun (Recommandé - Le Plus Rapide)

```bash
# Installer Bun (si non installé)
curl -fsSL https://bun.sh/install | bash

# Cloner le repository (si ce n'est pas déjà fait)
git clone https://github.com/VOTRE_USERNAME/face-morphing-studio.git
cd face-morphing-studio

# Installer les dépendances
bun install

# C'est tout ! 🎉
```

### Option 2 : Avec npm

```bash
# Installer les dépendances
npm install

# C'est tout ! 🎉 (mais plus lent que bun)
```

### Option 3 : Avec Yarn

```bash
# Installer les dépendances
yarn install

# C'est tout ! 🎉
```

### Option 4 : Avec pnpm

```bash
# Installer les dépendances
pnpm install

# C'est tout ! 🎉
```

---

## ⚙️ Configuration

### 1. Configuration de l'Environnement

```bash
# Copier le template
cp .env.example .env.local

# Éditer le fichier
nano .env.local
# ou
code .env.local
```

**Variables requises minimum :**
```env
DATABASE_URL="file:./dev.db"
NODE_ENV=development
```

### 2. Initialiser la Base de Données

```bash
# Générer le client Prisma
bun run db:generate

# Pousser le schéma vers la base de données
bun run db:push
```

### 3. Vérifier l'Installation

```bash
# Vérifier les dépendances
bun run lint

# Tester le build
bun run build
```

---

## 🚀 Démarrage

### Développement (Mode par Défaut)

```bash
# Démarrer le serveur de développement
bun run dev
```

**Serveur accessible à** : http://localhost:3000

**Fonctionnalités en mode dev** :
- ✅ Hot reload automatique
- ✅ Source maps pour debugging
- ✅ Logs détaillés
- ✅ Mode sombre par défaut

### Production

```bash
# Compiler pour la production
bun run build

# Démarrer le serveur de production
bun run start
```

---

## 📚 Structure du Projet

```
face-morphing-studio/
│
├── 📄 Documentation
│   ├── README.md              # Guide principal
│   ├── DEPENDENCIES.md       # Toutes les dépendances
│   ├── ARCHITECTURE.md        # Architecture technique
│   ├── GITHUB-GUIDE.md         # Guide GitHub
│   └── GUIDE_DEMARRAGE.md     # Ce fichier
│
├── 📦 src/                    # Code source
│   ├── components/           # Composants React
│   ├── hooks/                # Custom hooks
│   ├── lib/                  # Utilitaires
│   └── app/                  # Pages Next.js
│
├── 💾 prisma/                 # Base de données
├── ⚙️ Configuration         # Config fichiers
└── 📄 public/                # Assets statiques
```

---

## 🎯 Utilisation de l'Interface

### Colonne Gauche - Sources et Contrôles

1. **Détection Webcams**
   - Cliquez sur "🔄 Actualiser les périphériques"
   - Sélectionnez votre webcam dans le menu déroulant
   - Choisissez la résolution et FPS souhaités
   - Cliquez sur "▶️ Démarrer"

2. **Importation d'Images**
   - Glissez-déposez une image ou cliquez sur "📁 Télécharger une photo"
   - Les formats supportés : JPG, PNG, WebP, HEIC, BMP, TIFF
   - L'image apparaît dans l'historique récent (5 dernières)

3. **Contrôles de Face Swap**
   - **Intensité du morphing** : Ajustez le curseur (0-100%)
   - **Type de fusion** : Choisissez Naturel, Complet, ou Humoristique
   - **Réglages avancés** : Cliquez sur "⚙️ Paramètres avancés"
     - Opacité du visage cible
     - Ajustement couleur de peau
     - Synchronisation expressions
     - Conservation accessoires

### Colonne Centrale - Pipeline & Performance

1. **Monitoring en Temps Réel**
   - Observez les métriques de performance (FPS, latence, GPU/CPU)
   - Graphiques de performance mis à jour automatiquement

2. **Système de Cache**
   - Ajustez la durée du cache de détection faciale (100-2000ms)
   - Configurez la taille du buffer (3-30 frames)
   - Choisissez le mode de buffer : Ringbuffer, Adaptatif, Minimal

3. **Optimisation GPU**
   - Sélectionnez le GPU optimal (auto-détection disponible)
   - Choisissez le mode de priorité : Performance, Équilibré, Qualité
   - Activez/désactivez : Async compute, Half-precision, Batch processing

4. **Paramètres de Détection**
   - Fréquence de mise à jour : Chaque frame à 1/10
   - Modèle de détection : RetinaFace, MTCNN, BlazeFace, SCRFD
   - Nombre max de visages : 1-10

### Colonne Droite - Visualisation & Sortie

1. **Prévisualisation Principale**
   - Vue du résultat de face swap en temps réel
   - Contrôles de zoom : +/-, Fit, 1:1
   - Overlay d'informations (FPS, résolution, latence, timestamp)
   - Capture d'écran instantanée : 📸

2. **Contrôles de Sortie**
   - **Enregistrement** : Cliquez sur "⏺️ Enregistrer la vidéo"
   - **Streaming** : Cliquez sur "▶️ Démarrer le streaming"
   - Partage rapide : YouTube, Twitch, Facebook, Twitter, TikTok

3. **Comparaison Avant/Après**
   - Activez "👁️ Afficher comparaison"
   - Utilisez le curseur pour révéler l'original et le résultat

---

## 🎨 Personnalisation

### Thème Sombre/Clair

```javascript
// Le thème est sauvegardé automatiquement dans localStorage

// Les thèmes sont accessibles via le bouton en haut à droite
☀️ Clair - Mode lumineux
🌙 Sombre - Mode sombre (par défaut)
```

### Langue de l'Interface

Actuellement configuré en français (`fr`).

Langues supportées :
- 🇫🇷 Français (français)
- 🇬🇧 Anglais (english)
- 🇪🇸 Espagnol (español)
- 🇩🇪 Allemand (deutsch)
- 🇯🇵 Japonais (日本語)

---

## 🔧 Résolution des Problèmes

### Problème : L'application ne démarre pas

```bash
# 1. Vérifier si le serveur tourne déjà
ps aux | grep next

# 2. Tuer les processus existants
pkill -f "next-server"
pkill -f "next dev"

# 3. Nettoyer les caches
rm -rf .next node_modules/.turbo node_modules/.cache

# 4. Redémarrer
bun run dev
```

### Problème : Port 3000 déjà utilisé

```bash
# Option 1 : Utiliser un port différent
bun run dev -- -p 3001

# Option 2 : Changer le port dans package.json
# "dev": "next dev -p 3001"
```

### Problème : Webcam non détectée

```bash
# Vérifier les permissions
# Linux/Mac:
ls -la /dev/video*
sudo chmod 666 /dev/video0

# Windows: Vérifier les paramètres de confidentialité

# Tester avec un navigateur différent
# Autoriser l'accès à la caméra dans les paramètres du navigateur
```

### Problème : Performance faible

```bash
# 1. Vérifier l'utilisation GPU
# Ouvrir les outils de développement du navigateur
# F12 → Performance → GPU

# 2. Ajuster les paramètres
# Réduire la résolution (720p au lieu de 1080p)
# Réduire le FPS (24 ou 30 au lieu de 60)
# Désactiver les effets non nécessaires

# 3. Vérifier les logs
tail -f dev.log
```

### Problème : Erreur de build

```bash
# Nettoyer le cache Next.js
rm -rf .next

# Réinstaller les dépendances
rm -rf node_modules
bun install

# Vérifier TypeScript
bunx tsc --noEmit

# Vérifier ESLint
bun run lint
```

---

## 📊 Monitoring & Debugging

### Voir les Logs

```bash
# Logs du serveur en temps réel
tail -f dev.log

# Logs du serveur de production
tail -f server.log
```

### Activer le Debug Mode

```javascript
// Dans le navigateur, ouvrir la console et :
localStorage.setItem('debug', 'true');

// Les métriques détaillées seront alors affichées dans la console
```

### Outils de Développement

**React DevTools** : https://react.dev/
- Profiler pour analyser les re-rendus
- Composant pour inspecter les props et state

**Chrome DevTools** :
- Performance tab pour les animations
- Network tab pour les requêtes API
- Console pour les erreurs et logs

---

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel

# Suivre les instructions dans le terminal
```

### Docker

```bash
# Construire l'image Docker
docker build -t face-morphing-studio .

# Démarrer le conteneur
docker run -p 3000:3000 face-morphing-studio
```

---

## 📝 Checklist de Démarrage

Avant de commencer, vérifiez :

- [ ] Bun/npm/yarn installé
- [ ] Dépendances installées sans erreurs
- [ ] .env.local créé et configuré
- [ ] Base de données initialisée (`bun run db:push`)
- [ ] Lint passe (`bun run lint` ≅ 0 erreurs)
- [ ] Build réussi (`bun run build`)
- [ ] Serveur démarre (`bun run dev`)
- [ ] Port 3000 disponible
- [ ] Navigateur compatible installé
- [ ] Webcam accessible
- [ ] GPU drivers à jour

---

## 🎯 Premiers Pas avec l'Application

### 1. Test des Webcams

1. Ouvrir l'application : http://localhost:3000
2. Cliquer sur "🔄 Actualiser les périphériques"
3. Sélectionner votre webcam
4. Cliquer sur "▶️ Démarrer"
5. Vérifier que vous vous voyez dans l'aperçu

### 2. Premier Face Swap

1. Cliquez sur "📁 Télécharger une photo"
2. Sélectionnez une photo de visage
3. Ajuster l'intensité du morphing (~50%)
4. Observer le résultat dans la colonne centrale

### 3. Enregistrement

1. Activer la webcam
2. Cliquez sur "📸 Capture d'écran instantanée"
3. L'image téléchargée automatiquement

### 4. Streaming

1. Cliquez sur "▶️ Démarrer le streaming"
2. Sélectionner la plateforme (YouTube, Twitch, etc.)
3. Entrer votre Stream Key
4. Cliquer sur "Démarrer"
5. Le stream démarre (indicateur 🔴 EN DIRECT)

---

## 🆘 Support & Ressources

### Documentation

- **README.md** - Guide principal du projet
- **DEPENDENCIES.md** - Liste complète des dépendances (69 packages)
- **ARCHITECTURE.md** - Architecture technique et pipeline
- **GITHUB-GUIDE.md** - Guide complet pour GitHub

### Communauté

- **GitHub Issues** - Signaler des bugs et suggérer des améliorations
- **GitHub Discussions** - Poser des questions et partager des idées
- **GitHub Wiki** - Documentation supplémentaire

---

## ✅ Prochaine Étape

Une fois que vous avez :

1. ✅ Installé les dépendances
2. ✅ Configuré l'environnement
3. ✅ Démarré l'application

Vous êtes prêt à :

🚀 **Explorer les fonctionnalités de Face Morphing Studio !**

**Bonne découverte !** 🎉

---

*Guide de Démarrage v1.0 - Face Morphing Studio*
