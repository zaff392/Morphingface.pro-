# 📦 Dépendances du Projet Face Morphing Studio

*Liste complète de toutes les dépendances, versions et descriptions*

---

## 📦 Dépendances Principales (Production)

### Framework & Core Runtime

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 1 | **next** | ^16.1.1 | Framework React Next.js 16 avec App Router et Server Components |
| 2 | **react** | ^19.0.0 | Bibliothèque React pour la construction d'interfaces utilisateur |
| 3 | **react-dom** | ^19.0.0 | DOM bindings pour React (rendu côté client) |

---

## 🎨 UI & Styling

### CSS & Design System

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 4 | **tailwindcss** | ^4 | Framework CSS utility-first avec JIT compiler |
| 5 | **tailwind-merge** | ^3.3.1 | Fusion intelligente de classes Tailwind CSS pour éviter les conflits |
| 6 | **tailwindcss-animate** | ^1.0.7 | Animations Tailwind CSS intégrées et performantes |

### Theme & Styling Utilities

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 7 | **next-themes** | ^0.4.6 | Gestion de thèmes sombre/clair avec persistance localStorage |
| 8 | **class-variance-authority** | ^0.7.1 | Gestion des variantes de composants (size, variant, etc.) |
| 9 | **clsx** | ^2.1.1 | Utilitaire de classes conditionnelles pour Tailwind |

### Icons & Typography

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 10 | **lucide-react** | ^0.525.0 | Bibliothèque de 1,000+ icônes SVG (remplace Feather Icons) |

### Animations

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 11 | **framer-motion** | ^12.23.2 | Bibliothèque d'animations de production pour React |

---

## 🧩 UI Components (shadcn/ui + Radix UI)

### Composants Primitifs Radix UI

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 12 | **@radix-ui/react-accordion** | ^1.2.11 | Accordéons pliables avec animation fluide |
| 13 | **@radix-ui/react-alert-dialog** | ^1.1.14 | Dialogues d'alerte modales accessibles |
| 14 | **@radix-ui/react-aspect-ratio** | ^1.1.7 | Contrôle du ratio d'aspect des conteneurs |
| 15 | **@radix-ui/react-avatar** | ^1.1.10 | Composants avatars utilisateur avec image/fallback |
| 16 | **@radix-ui/react-checkbox** | ^1.3.2 | Cases à cocher accessibles et personnalisables |
| 17 | **@radix-ui/react-collapsible** | ^1.1.11 | Sections de contenu pliables/dépliables |
| 18 | **@radix-ui/react-context-menu** | ^2.2.15 | Menus contextuels clic-droit personnalisables |
| 19 | **@radix-ui/react-dialog** | ^1.1.14 | Dialogues modales accessibles et personnalisables |
| 20 | **@radix-ui/react-dropdown-menu** | ^2.1.15 | Menus déroulants pour actions |
| 21 | **@radix-ui/react-hover-card** | ^1.1.14 | Cartes avec effet hover et focus visible |
| 22 | **@radix-ui/react-label** | ^2.1.7 | Labels de formulaire accessibles (aria-labelledby) |
| 23 | **@radix-ui/react-menubar** | ^1.1.15 | Barre de menu de navigation de l'application |
| 24 | **@radix-ui/react-navigation-menu** | ^1.2.13 | Menu de navigation pour navigation complexe |
| 25 | **@radix-ui/react-popover** | ^1.1.14 | Popovers flottants pour contenu additionnel |
| 26 | **@radix-ui/react-progress** | ^1.1.7 | Barres de progression pour chargement et processus |
| 27 | **@radix-ui/react-radio-group** | ^1.3.7 | Groupes de boutons radio exclusifs |
| 28 | **@radix-ui/react-scroll-area** | ^1.2.9 | Zones de défilement personnalisées avec smooth scrolling |
| 29 | **@radix-ui/react-select** | ^2.2.5 | Sélecteurs déroulants accessibles et personnalisables |
| 30 | **@radix-ui/react-separator** | ^1.1.7 | Lignes de séparation visuelle |
| 31 | **@radix-ui/react-slider** | ^1.3.5 | Curseurs pour contrôle de valeurs numériques |
| 32 | **@radix-ui/react-slot** | ^1.2.3 | Composant Slot pour composition flexible |
| 33 | **@radix-ui/react-switch** | ^1.2.5 | Interrupteurs on/off accessibles |
| 34 | **@radix-ui/react-tabs** | ^1.1.12 | Onglets pour organisation de contenu |
| 35 | **@radix-ui/react-toast** | ^1.2.14 | Notifications toast non-intrusives |
| 36 | **@radix-ui/react-toggle** | ^1.1.9 | Boutons toggle à deux états |
| 37 | **@radix-ui/react-toggle-group** | ^1.1.10 | Groupes de toggles exclusifs |

---

## 🤖 Artificial Intelligence & Computer Vision

### MediaPipe (Google)

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 38 | **@mediapipe/face_mesh** | ^0.4.1633559619 | Détection faciale et extraction de 468 landmarks 3D en temps réel |
| 39 | **@mediapipe/camera_utils** | ^0.3.1675466862 | Utilitaires pour gestion des flux caméra MediaPipe |
| 40 | **@mediapipe/drawing_utils** | ^0.3.1675466124 | Utilitaires pour dessiner les landmarks et overlays sur canvas |

### TensorFlow.js (Google)

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 41 | **@tensorflow/tfjs** | ^4.22.0 | TensorFlow.js pour Machine Learning côté client |
| 42 | **@tensorflow/tfjs-backend-webgl** | ^4.22.0 | Backend WebGL pour accélération GPU TensorFlow.js |
| 43 | **@tensorflow/tfjs-converter** | ^4.22.0 | Convertisseur pour les modèles TensorFlow vers format web |

---

## 📊 State Management & Data

### State Management

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 44 | **zustand** | ^5.0.6 | Store d'état léger et performant (alternative à Redux/Context) |

### Server State

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 45 | **@tanstack/react-query** | ^5.82.0 | Gestion de l'état serveur avec cache, revalidation et déduplication |

### Data Tables & Drag & Drop

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 46 | **@tanstack/react-table** | ^8.21.3 | Tableaux de données réactifs avec tri, filtration, pagination |
| 47 | **@dnd-kit/core** | ^6.3.1 | Kit Drag & Drop léger et performant |
| 48 | **@dnd-kit/sortable** | ^10.0.0 | Extension DnD pour tri par glisser-déposer |
| 49 | **@dnd-kit/utilities** | ^3.2.2 | Utilitaires pour DnD Kit (animations, sensors) |

### Forms & Validation

| # | Package | Version | Description |
|---|----------|-------------|
| 50 | **@hookform/resolvers** | ^5.1.1 | Résolveurs de validation pour react-hook-form |
| 51 | **react-hook-form** | ^7.60.0 | Gestion de formulaires performante avec validation |
| 52 | **zod** | ^4.0.2 | Bibliothèque de validation de schémas TypeScript-first |

---

## 💾 Database & ORM

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 53 | **@prisma/client** | ^6.11.1 | Client Prisma pour accès type-safe à la base de données |
| 54 | **prisma** | ^6.11.1 | ORM moderne pour PostgreSQL, MySQL, SQLite, SQL Server, MongoDB |

---

## 📈 Charts & Visualization

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 55 | **recharts** | ^3.7.0 | Bibliothèque de graphiques React composée et déclarative |
| 56 | **embla-carousel-react** | ^8.6.0 | Carrousel réactif et accessible avec touch swipe |

---

## 🛠 Utilities & Tools

### Notifications & Modals

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 57 | **sonner** | ^2.0.6 | Système de notifications toast intelligent et accessible |
| 58 | **vaul** | ^1.1.2 | Dialogues accessibles (alternative Radix UI) |

### Date & Time

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 59 | **date-fns** | ^4.1.0 | Manipulation et formatage de dates moderne et léger |

### Input & Keyboard

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 60 | **input-otp** | ^1.4.2 | Composant de champ OTP (One-Time Password) sécurisé |
| 61 | **cmdk** | ^1.1.1 | Command palette (⌘K) pour navigation rapide |

### Image Processing

| # | Package | Version | Description |
|---|----------|-------------|
| 62 | **sharp** | ^0.34.3 | Traitement d'images haute performance (redimensionnement, conversion, filtres) |

### Identifiers

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 63 | **uuid** | ^11.1.0 | Génération d'UUID RFC412 v4 (universellement unique) |

### UI Enhancements

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 64 | **react-resizable-panels** | ^3.0.3 | Panneaux redimensionnables avec persist des dimensions |

### Documentation

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 65 | **react-markdown** | ^10.1.0 | Rendu Markdown sécurisé et personnalisable |
| 66 | **react-syntax-highlighter** | ^15.6.1 | Coloration syntaxique pour code avec langages multiples |

---

## 🌍 Internationalization

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 67 | **next-intl** | ^4.3.4 | Internationalisation pour Next.js avec i18n routing |

---

## 🔐 Authentication

| # | Package | Version | Description |
|---|----------|-------------|
| 68 | **next-auth** | ^4.24.11 | Authentification complète pour Next.js (OAuth, Credentials, Magic Links) |

---

## ✍ Editor

| # | Package | Version | Description |
|---|----------|-------------|
| 69 | **@mdxeditor/editor** | ^3.39.1 | Éditeur WYSIWYG pour Markdown et MDX avec plugins |

---

## 🛠️ Dépendances de Développement

### TypeScript & Build Tools

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 70 | **typescript** | ^5 | Compilateur TypeScript avec vérification de types statique |

### ESLint & Linting

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 71 | **eslint** | ^9 | Linter JavaScript/ES6 avec plugins personnalisables |
| 72 | **eslint-config-next** | ^16.1.1 | Configuration ESLint pour Next.js (inclut React hooks, a11y, etc.) |

### Bundling

| # | Package | Version | Description |
|---|----------|-------------|
| 73 | **@tailwindcss/postcss** | ^4 | PostCSS pour transformation Tailwind |
| 74 | **tailwindcss** | ^4 | Framework CSS Tailwind |
| 75 | **tw-animate-css** | ^1.3.5 | Animations compatibles Tailwind |

### Type Definitions

| # | Package | Version | Description |
|---|----------|----------|-------------|
| 76 | **@types/react** | ^19 | Définitions de types pour React |
| 77 | **@types/react-dom** | ^19 | Définitions de types pour React DOM |
| 78 | **bun-types** | ^1.3.4 | Définitions de types Bun (runtime JS) |

---

## 📊 Statistiques des Dépendances

### Répartition par Catégorie

- **UI & Styling** : 15 packages (22%)
- **AI & Computer Vision** : 6 packages (9%)
- **State Management** : 5 packages (7%)
- **Utilities** : 11 packages (16%)
- **Framework & Core** : 3 packages (4%)
- **Database** : 2 packages (3%)
- **DevDependencies** : 9 packages (13%)
- **Others** : 17 packages (25%)

### Taille du projet

```bash
# Taille des node_modules
du -sh node_modules

# Taille avec tailwindcss JIT
du -sh .next
```

---

## 🔄 Cycle de Vie des Dépendances

### Installation

```bash
bun install
```

### Mise à jour

```bash
bun update
# Mise à jour des dépendances majeures
bun update next react @mediapipe/face_mesh
```

### Audit de sécurité

```bash
bun audit
# Vérifier les vulnérabilités de sécurité
```

### Nettoyage

```bash
# Supprimer les dépendances non utilisées
bun pm cache rm

# Réinstaller proprement
rm -rf node_modules bun.lockb
bun install
```

---

## 📝 Notes de Version

- **Next.js 16.1.1** : Dernière version stable avec Turbopack
- **React 19.0.0** : Dernière version de React avec améliorations de performance
- **MediaPipe 0.4.16** : Version stable pour détection faciale en temps réel
- **TensorFlow.js 4.22.0** : Version stable avec WebGL backend optimisé

---

## 🛡 Sécurité

Toutes les dépendances sont maintenues activement et auditées pour les vulnérabilités de sécurité.

**À surveiller** :
- MediaPipe et TensorFlow.js (grands bundles)
- Packages de gestion de formulaires (validation côté serveur également requise)
- Authentification (utilisation de HTTPS en production)

---

*Document généré automatiquement - Mis à jour : 2024*
