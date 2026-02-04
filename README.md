# 🎭 Face Morphing Studio

<div align="center">

![Face Morphing Studio](https://img.shields.io/badge/version-1.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-16.1.3-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

*Application de morphing facial et face swap en temps réel avec interface en trois colonnes*

[📖 Documentation](#documentation) • [🚀 Installation](#installation) • [🎯 Fonctionnalités](#fonctionnalités) • [📚 Dépendances](#dépendances)

---

## 📝 Description

**Face Morphing Studio** est une application web de morphing facial et de face swap en temps réel, construite avec Next.js 16, TypeScript et une interface utilisateur moderne en trois colonnes. L'application utilise des technologies de pointe comme MediaPipe pour la détection faciale, TensorFlow.js pour le traitement d'images, et une interface utilisateur élégante avec shadcn/ui.

### 🎨 Design & UX

- **Interface en trois colonnes** pour une expérience utilisateur optimale
- **Thème sombre/clair** avec persistance des préférences
- **Responsive design** adapté mobile, tablette et desktop
- **Animations fluides** avec Framer Motion
- **Feedback visuel** avec badges, indicateurs et notifications

### ⚡ Performance

- **Pipeline GPU optimisé** avec cache intelligent
- **Monitoring en temps réel** des performances (FPS, latence, utilisation GPU/CPU)
- **Gestion adaptative** du buffer pour minimiser les saccades
- **Optimisations techniques** : Async compute, Half-precision (FP16), Batch processing

---

## 🎯 Fonctionnalités

### 🎥 Source Vidéo

- **Détection multi-protocoles des webcams** :
  - Windows : DirectShow, Windows Media Foundation, MSMF
  - macOS : AVFoundation avec énumération complète
  - Linux : Video4Linux2 (V4L2) avec udev monitoring
  - **Webcams virtuelles** : OBS Virtual Camera, Snap Camera, ManyCam, NVIDIA Broadcast, etc.

- **Contrôles de capture** :
  - Sélection de la résolution : 480p, 720p, 1080p, 4K
  - Sélection du FPS : 15, 24, 30, 60 FPS
  - Détection automatique du FPS max supporté
  - Indicateur de FPS en temps réel

- **Indicateurs d'état** :
  - LED de connexion : 🟢 Connecté | 🔴 Déconnecté | 🟡 En cours d'initialisation
  - Toggle Activer / Désactiver la webcam
  - Compteur de frames capturées

### 📸 Importation d'Images

- **Zone de glisser-déposer** avec bordure en pointillés
- **Formats supportés** : JPG, PNG, WebP, HEIC, BMP, TIFF
- **Outils de recadrage** :
  - Détection faciale automatique avec rectangle vert
  - Rotation ±180°, flip horizontal/vertical
  - Zoom sur le visage détecté
- **Historique récent** : Carrousel horizontal des 5 dernières images

### 🎭 Contrôles de Face Swap

- **Intensité du morphing** : Curseur 0% à 100%
- **Type de fusion** : Naturel | Complet | Humoristique
- **Réglages avancés** :
  - Opacité du visage cible
  - Ajustement couleur de peau
  - Synchronisation expressions faciales
  - Conservation accessoires (Lunettes, Bijoux, Barbe/Moustache)

### 📊 Pipeline GPU & Performance

- **Visualisation en temps réel** du pipeline de traitement
- **Tableau de bord des performances** :
  - FPS Entrée/Sortie
  - Latence totale et par étape
  - Frame drops et Jitter
  - Utilisation GPU, CPU, VRAM
- **Système de cache intelligent** :
  - Cache de détection faciale (100-2000ms configurable)
  - Cache de landmarks faciaux avec réutilisation
  - Cache de modèles pré-chargés en VRAM
- **Gestion du buffer optimisé** :
  - Taille configurable (3-30 frames)
  - Modes : Ringbuffer, Adaptatif, Minimal
  - Stratégies de récupération
- **Optimisation GPU avancée** :
  - Sélection du dispositif multi-GPU
  - Modes de priorité : Performance maximale, Équilibré, Qualité maximale
  - Allocation mémoire dynamique
  - Toggles : Async compute, Half-precision, Batch processing

### 🎬 Export & Streaming

- **Formats de sortie** : MP4 (H.264, H.265), WebM (VP9, AV1)
- **Qualité de compression** : Curseur 1-100%
- **Résolutions Ultra HD** : 1080p, 1440p, 4K, 5K, 8K
- **Streaming professionnel** :
  - Plateformes : YouTube, Twitch, Facebook Live, RTMP Custom
  - Configuration RTMP avec Stream Key
  - Métadonnées : Titre, Description, Catégorie
  - Indicateurs : Spectateurs, Durée, Statut
- **Multi-enregistrement** :
  - Enregistrement simultané de plusieurs caméras
  - Layouts : Grille, Horizontal, Vertical
  - Export avec résolution configurable
  - Historique des enregistrements avec téléchargement

### 🤖 AR Filters & Morphing Presets

- **Filtres AR en temps réel** : Beauté, Cartoon, Vieillissement, etc.
- **Presets de morphing** :
  - Transitions d'âge
  - Changements de genre
  - Expressions émotionnelles
  - Fusion de visages
- **Intensité ajustable** pour tous les effets

---

## 🚀 Installation

### Prérequis

```bash
# Node.js (Bun recommandé)
Bun >= 1.0.0

# ou
Node.js >= 18.0.0
```

### Étapes d'installation

1. **Cloner le repository**
```bash
git clone https://github.com/votre-username/face-morphing-studio.git
cd face-morphing-studio
```

2. **Installer les dépendances**
```bash
bun install
# ou
npm install
# ou
yarn install
```

3. **Configuration de la base de données**
```bash
# Initialiser Prisma
bun run db:generate

# Pousser le schéma
bun run db:push
```

4. **Démarrer le serveur de développement**
```bash
bun run dev
```

5. **Accéder à l'application**
```
Ouvrir http://localhost:3000 dans votre navigateur
```

### Variables d'environnement

Créer un fichier `.env.local` à la racine :

```env
# Base de données
DATABASE_URL="file:./dev.db"

# Clé API z-ai (optionnel pour certaines fonctionnalités)
ZAI_API_KEY="votre_clé_api_ici"

# Configuration Next.js
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## 📚 Dépendances

### Framework & Core

| Package | Version | Description |
|---------|----------|-------------|
| **next** | ^16.1.1 | Framework React Next.js 16 avec App Router |
| **react** | ^19.0.0 | Bibliothèque React |
| **react-dom** | ^19.0.0 | React DOM bindings |

### UI & Styling

| Package | Version | Description |
|---------|----------|-------------|
| **tailwindcss** | ^4 | Framework CSS utility-first |
| **tailwind-merge** | ^3.3.1 | Fusion intelligente des classes Tailwind |
| **tailwindcss-animate** | ^1.0.7 | Animations Tailwind |
| **next-themes** | ^0.4.6 | Thème sombre/clair |
| **class-variance-authority** | ^0.7.1 | Gestion des variantes de composants |
| **clsx** | ^2.1.1 | Utilitaire de classes conditionnelles |
| **lucide-react** | ^0.525.0 | Bibliothèque d'icônes |
| **framer-motion** | ^12.23.2 | Animations de production |

### UI Components

| Package | Version | Description |
|---------|----------|-------------|
| **@radix-ui/*** | Various | Composants UI accessibles et personnalisables |
| - accordion | ^1.2.11 | Accordéons |
| - alert-dialog | ^1.1.14 | Dialogues d'alerte |
| - aspect-ratio | ^1.1.7 | Ratio d'aspect |
| - avatar | ^1.1.10 | Avatars utilisateur |
| - checkbox | ^1.3.2 | Cases à cocher |
| - collapsible | ^1.1.11 | Sections pliables |
| - context-menu | ^2.2.15 | Menus contextuels |
| - dialog | ^1.1.14 | Dialogues modales |
| - dropdown-menu | ^2.1.15 | Menus déroulants |
| - hover-card | ^1.1.14 | Cartes avec hover |
| - label | ^2.1.7 | Labels de formulaire |
| - menubar | ^1.1.15 | Barre de menu |
| - navigation-menu | ^1.2.13 | Menu de navigation |
| - popover | ^1.1.14 | Popovers |
| - progress | ^1.1.7 | Barres de progression |
| - radio-group | ^1.3.7 | Groupes radio |
| - scroll-area | ^1.2.9 | Zones de défilement |
| - select | ^2.2.5 | Sélecteurs |
| - separator | ^1.1.7 | Séparateurs |
| - slider | ^1.3.5 | Curseurs |
| - slot | ^1.2.3 | Slots de composants |
| - switch | ^1.2.5 | Interrupteurs |
| - tabs | ^1.1.12 | Onglets |
| - toast | ^1.2.14 | Notifications toast |
| - toggle | ^1.1.9 | Toggles |
| - toggle-group | ^1.1.10 | Groupes de toggles |
| - tooltip | ^1.2.7 | Info-bulles |

### AI & Computer Vision

| Package | Version | Description |
|---------|----------|-------------|
| **@mediapipe/face_mesh** | ^0.4.16 | Détection faciale et landmarks |
| **@mediapipe/camera_utils** | ^0.3.167 | Utilitaires caméra MediaPipe |
| **@mediapipe/drawing_utils** | ^0.3.167 | Utilitaires de dessin MediaPipe |
| **@tensorflow/tfjs** | ^4.22.0 | TensorFlow.js pour face swap |
| **@tensorflow/tfjs-backend-webgl** | ^4.22.0 | Backend WebGL TensorFlow |
| **@tensorflow/tfjs-converter** | ^4.22.0 | Convertisseur TensorFlow |

### State Management & Data

| Package | Version | Description |
|---------|----------|-------------|
| **zustand** | ^5.0.6 | Gestion d'état légère |
| **@tanstack/react-query** | ^5.82.0 | Gestion de l'état serveur |
| **@tanstack/react-table** | ^8.21.3 | Tableaux de données réactifs |
| **@dnd-kit/core** | ^6.3.1 | Drag and drop kit |
| **@dnd-kit/sortable** | ^10.0.0 | Tri par drag & drop |
| **@dnd-kit/utilities** | ^3.2.2 | Utilitaires DnD |
| **zod** | ^4.0.2 | Validation de schémas |
| **@hookform/resolvers** | ^5.1.1 | Résolveurs react-hook-form |
| **react-hook-form** | ^7.60.0 | Gestion de formulaires |

### Database & ORM

| Package | Version | Description |
|---------|----------|-------------|
| **@prisma/client** | ^6.11.1 | Client Prisma |
| **prisma** | ^6.11.1 | ORM PostgreSQL/MySQL/SQLite |

### Charts & Visualization

| Package | Version | Description |
|---------|----------|-------------|
| **recharts** | ^3.7.0 | Bibliothèque de graphiques |
| **embla-carousel-react** | ^8.6.0 | Carrousels réactifs |

### Utilities & Tools

| Package | Version | Description |
|---------|----------|-------------|
| **sonner** | ^2.0.6 | Notifications toast |
| **vaul** | ^1.1.2 | Dialogues accessibles |
| **date-fns** | ^4.1.0 | Manipulation de dates |
| **input-otp** | ^1.4.2 | Champs OTP |
| **cmdk** | ^1.1.1 | Command palette (⌘K) |
| **sharp** | ^0.34.3 | Traitement d'images |
| **uuid** | ^11.1.0 | Génération d'UUID |
| **react-resizable-panels** | ^3.0.3 | Panneaux redimensionnables |
| **react-markdown** | ^10.1.0 | Rendu Markdown |
| **react-syntax-highlighter** | ^15.6.1 | Coloration syntaxique |

### Internationalization

| Package | Version | Description |
|---------|----------|-------------|
| **next-intl** | ^4.3.4 | Internationalisation Next.js |

### Authentication

| Package | Version | Description |
|---------|----------|-------------|
| **next-auth** | ^4.24.11 | Authentification Next.js |

### Editor

| Package | Version | Description |
|---------|----------|-------------|
| **@mdxeditor/editor** | ^3.39.1 | Éditeur Markdown/MDX |

---

## 🏗 Architecture & Mode de Fonctionnement

### Structure du Projet

```
face-morphing-studio/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx            # Page principale (interface 3 colonnes)
│   │   ├── layout.tsx           # Layout global
│   │   └── globals.css         # Styles globaux
│   ├── components/              # Composants React
│   │   ├── ui/                 # Composants shadcn/ui réutilisables
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── slider.tsx
│   │   │   └── ... (autres composants)
│   │   ├── PerformanceCharts.tsx # Graphiques de performance
│   │   ├── StreamingConfig.tsx  # Configuration streaming
│   │   ├── MultiCameraRecorder.tsx # Multi-caméra
│   │   ├── UltraHDExport.tsx     # Export Ultra HD
│   │   └── ...
│   ├── hooks/                   # Custom React hooks
│   │   ├── useMediaPipeFaceMesh.ts  # Détection faciale
│   │   ├── useMediaRecorder.ts        # Enregistrement vidéo
│   │   ├── usePerformanceMetrics.ts   # Monitoring performance
│   │   ├── usePerformanceHistory.ts   # Historique performance
│   │   ├── useTensorFlowFaceSwap.ts  # Face swap TF.js
│   │   ├── useARFilters.ts           # Filtres AR
│   │   └── ...
│   ├── lib/                     # Bibliothèques utilitaires
│   │   ├── morphingPresets.ts    # Presets de morphing
│   │   └── ...
│   └── styles/                  # Styles supplémentaires
├── prisma/
│   ├── schema.prisma            # Schéma de base de données
│   └── ...
├── public/                     # Assets statiques
├── mini-services/               # Micro-services (WebSocket, etc.)
├── .env.local                 # Variables d'environnement (non versionné)
├── next.config.ts              # Configuration Next.js
├── tailwind.config.ts          # Configuration Tailwind
└── tsconfig.json               # Configuration TypeScript
```

### Pipeline de Traitement

```
┌─────────────────────────────────────────────────────────────────┐
│                     Pipeline de Traitement GPU               │
└─────────────────────────────────────────────────────────────────┘
                            ↓
    ┌───────────┐    ┌────────────┐    ┌──────────┐
    │  Webcam   │───→│ Décodeur   │───→│ Pré-traitement │
    └───────────┘    └────────────┘    └──────────┘
                                             ↓
                            ┌──────────────┐
                            │ Détection    │───→ Landmarks faciaux
                            │  Faciale     │
                            └──────────────┘
                                             ↓
                            ┌──────────────┐
                            │ Alignement  │
                            └──────────────┘
                                             ↓
                            ┌──────────────┐
                            │ Face Swap   │───→ Morphing
                            └──────────────┘         ↓
                                             ↓
                            ┌──────────────┐
                            │Post-traitement│
                            └──────────────┘
                                             ↓
                            ┌──────────────┐
                            │  Encodeur   │
                            └──────────────┘
                                             ↓
                            ┌──────────────┐
                            │   Sortie   │
                            └──────────────┘
```

### Flux de Données

1. **Capture** : Webcam → MediaStream API
2. **Traitement** : Canvas 2D/WebGL → Tensor → TensorFlow.js
3. **Détection** : MediaPipe Face Mesh → Landmarks (468 points)
4. **Alignement** : Matrices de transformation → Normalisation
5. **Face Swap** : Modèles de deep learning → Tensor de sortie
6. **Rendu** : Canvas → affichage en temps réel

### Système de Cache

**Cache de Détection Faciale**
- Durée de vie : 100ms - 2000ms (configurable, défaut 500ms)
- Invalidation automatique si mouvement > 10% détecté
- Réutilisation des landmarks si variation < 5%

**Cache de Modèles**
- Modèles pré-chargés en VRAM
- Ejection individuelle des modèles
- Priorisation par fréquence d'utilisation

**Buffer Frames**
- Taille configurable : 3-30 frames (défaut 6)
- Modes : Ringbuffer (FIFO), Adaptatif, Minimal
- Stratégies de récupération : Oldest frame, Newest frame, Smart interpolation

### Gestion d'État

**Zustand** (Client State)
- État UI (thème, préférences utilisateur)
- État de capture (caméra active, sélectionnée)
- État de recording

**TanStack Query** (Server State)
- Données de performance
- Métadonnées de streaming
- Historique des enregistrements

### Base de Données

**Prisma ORM** + **SQLite** (dév)
- Utilisateurs et préférences
- Historique des enregistrements
- Presets utilisateur personnalisés
- Métadonnées de sessions

---

## 📖 Scripts Disponibles

```bash
# Développement
bun run dev              # Démarrer le serveur de développement (port 3000)

# Build & Production
bun run build           # Compiler pour la production
bun run start            # Démarrer le serveur de production

# Code Quality
bun run lint             # Exécuter ESLint

# Base de données
bun run db:push          # Pousser le schéma Prisma
bun run db:generate      # Générer le client Prisma
bun run db:migrate       # Exécuter les migrations
bun run db:reset         # Réinitialiser la base de données
```

---

## 🎨 Personnalisation

### Thèmes

L'application supporte les thèmes sombre et clair avec persistance locale :
- **Thème sombre** par défaut (réduit la fatigue oculaire)
- **Thème clair** disponible
- **Synchronisation** avec préférences système (optionnel)

### Préférences Utilisateur

- Langue (via next-intl)
- Résolution de sortie par défaut
- FPS par défaut
- Notifications sonores
- Historique automatique activé/désactivé

---

## 🔧 Configuration

### Tailwind CSS

```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("tailwindcss-animate")],
}
export default config
```

### TypeScript

```json
// tsconfig.json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable"],
    "jsx": "preserve",
    "strict": true,
    "target": "ES2015",
    "module": "ESNext"
  }
}
```

### Next.js

```typescript
// next.config.ts
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    domains: [],
  },
  // Configuration pour le cross-origin en dev
  experimental: {
    allowedDevOrigins: [
      'preview-chat-*.space.z.ai'
    ]
  }
}

export default nextConfig
```

---

## 🐛 Résolution des Problèmes

### Problème : Import MediaPipe FaceMesh
**Solution** : L'icône `Record` n'existe pas dans lucide-react, utilisée `Circle` à la place.

### Problème : Cache corrompu Turbopack
**Solution** : Supprimer les caches `.next`, `.turbo`, `node_modules/.turbo`

```bash
rm -rf .next .turbo node_modules/.turbo node_modules/.cache
bun run dev
```

### Problème : Port déjà utilisé
**Solution** : Changer le port ou tuer le processus existant

```bash
# Changer le port dans package.json ou utiliser PORT=3001
# ou tuer le processus
pkill -f "next-server"
```

---

## 🤝 Contribution

Les contributions sont les bienvenues !

1. Fork le repository
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

---

## 📄 License

Ce projet est sous license **MIT** - voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👥 Crédits

### Technologies principales

- **Next.js** - Framework React
- **MediaPipe** - Détection faciale et landmarks
- **TensorFlow.js** - Deep learning dans le navigateur
- **shadcn/ui** - Composants UI élégants
- **Radix UI** - Composants primitifs accessibles

### Inspirations & Ressources

- [MediaPipe Face Mesh](https://google.github.io/mediapipe/solutions/vision/face_mesh)
- [TensorFlow.js](https://www.tensorflow.org/js)
- [shadcn/ui](https://ui.shadcn.com)
- [Radix UI](https://www.radix-ui.com)

---

## 📞 Démonstration

Voir l'application en action sur : [DEMO_URL_AJOUTER_ICI]

---

<div align="center">

**⭐ Si ce projet vous a été utile, n'oubliez pas de le starer !**

[⬆️ Retour en haut](#-face-morphing-studio)

**Créé avec ❤️ par Face Morphing Team**

</div>
