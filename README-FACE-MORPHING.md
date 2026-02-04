# Face Morphing Studio 🎭

Application de morphing facial en temps réel avec MediaPipe et TensorFlow.js

## 🌟 Caractéristiques

### Détection Faciale Avancée
- **MediaPipe Face Mesh** : Détection de 468 points 3D du visage
- **Tracking en temps réel** : Suivi fluide des expressions faciales
- **Multi-détection** : Support de plusieurs visages (configurable)

### Morphing Facial
- **TensorFlow.js** : Traitement d'IA directement dans le navigateur
- **3 modes de fusion** :
  - 🎭 Naturel : Conservation des textures originales
  - 🔄 Complet : Remplacement total du visage
  - 😄 Humoristique : Exagération des traits facials
- **Contrôles avancés** :
  - Intensité du morphing (0-100%)
  - Opacité du visage cible
  - Ajustement couleur de peau
  - Synchronisation des expressions

### Performance Monitoring
- **Métriques en temps réel** :
  - FPS Entrée/Sortie
  - Latence de traitement
  - Utilisation GPU/CPU
  - Frame drops et jitter
- **Pipeline GPU** : Visualisation du flux de traitement
- **Cache intelligent** : Optimisation des ressources

### Capture & Export
- **Capture d'écran** : Images PNG haute qualité
- **Enregistrement vidéo** : WebM/MP4 avec différents codecs
- **Historique** : Accès rapide aux captures récentes
- **Export flexible** : Multiple formats supportés

## 🚀 Installation

### Prérequis
- Node.js 18+ ou Bun
- Un navigateur moderne avec support WebGL (Chrome, Edge, Firefox)

### Dépendances
```bash
bun install
```

Les principales dépendances installées :
- `@mediapipe/face_mesh` : Détection faciale
- `@mediapipe/camera_utils` : Utilitaires caméra
- `@mediapipe/drawing_utils` : Visualisation landmarks
- `@tensorflow/tfjs` : Core TensorFlow.js
- `@tensorflow/tfjs-converter` : Conversion de modèles
- `@tensorflow/tfjs-backend-webgl` : Accélération GPU WebGL

## 📁 Structure du Projet

```
src/
├── app/
│   └── page.tsx                    # Page principale de l'application
├── components/
│   └── ui/                         # Composants shadcn/ui
├── hooks/
│   ├── useMediaPipeFaceMesh.ts      # Hook MediaPipe Face Mesh
│   ├── useMediaRecorder.ts          # Hook enregistrement vidéo
│   ├── usePerformanceMetrics.ts     # Hook métriques de performance
│   └── useTensorFlowFaceSwap.ts   # Hook TensorFlow.js Face Swap
└── lib/
    └── db.ts                       # Prisma client (si nécessaire)
```

## 💻 Utilisation

### Démarrage du serveur de développement
```bash
bun run dev
```

L'application sera accessible sur http://localhost:3000

### Interface en 3 Colonnes

#### Colonne Gauche - Sources et Contrôles
1. **Source Vidéo** :
   - Sélection de la webcam
   - Configuration de résolution et FPS
   - Statut MediaPipe et TensorFlow.js

2. **Import d'Image** :
   - Glisser-déposer ou clic pour télécharger
   - Formats supportés : JPG, PNG, WebP, HEIC, BMP, TIFF
   - Historique des 5 dernières images

3. **Contrôles Morphing** :
   - Curseur d'intensité
   - Sélection du type de fusion
   - Réglages avancés (opacité, couleur, expressions)
   - Affichage des landmarks facials

#### Colonne Centrale - Pipeline et Performance
1. **Pipeline GPU** :
   - Visualisation du flux de traitement
   - Diagramme en temps réel des étapes

2. **Métriques Temps Réel** :
   - FPS Entrée/Sortie avec graphiques
   - Latence et Frame drops
   - Utilisation GPU (WebGL) et CPU
   - Consommation mémoire

3. **Paramètres Avancés** :
   - Mode de priorité GPU
   - Configuration du cache et buffer
   - Modèle de détection faciale
   - Fréquence de détection

4. **Format de Sortie** :
   - Résolution de sortie
   - Format de fichier (WebM, MP4, GIF)
   - Qualité et bitrate
   - Mode de prévisualisation

#### Colonne Droite - Visualisation et Sortie
1. **Prévisualisation** :
   - Vue vidéo en temps réel
   - Contrôles de zoom
   - Overlay d'informations (FPS, latence, résolution)
   - Toggle landmarks facials

2. **Enregistrements** :
   - Liste des enregistrements récents
   - Téléchargement des vidéos
   - Suppression des enregistrements

3. **Sortie** :
   - Démarrage/Arrêt du streaming
   - Statut de connexion
   - Partage sur réseaux sociaux

4. **Comparaison** :
   - Vue côte à côte source/résultat
   - Curseur de comparaison avant/après
   - Métriques de qualité

## 🎨 Fonctionnalités Techniques

### MediaPipe Face Mesh
- Détection de 468 landmarks 3D
- Tracking des expressions faciales
- Refinement des landmarks (yeux, lèvres)
- Performance optimisée avec WebGL

### TensorFlow.js
- Initialisation automatique du backend WebGL
- Chargement de modèles pré-entraînés
- Pipeline de face swap
- Fusion adaptative selon les paramètres

### Performance Metrics
- Calcul FPS en temps réel
- Mesure de latence
- Estimation utilisation GPU/CPU
- Détection frame drops

### Media Recorder
- Support de multiple formats (WebM, MP4)
- Configuration bitrate
- Capture d'écran en PNG
- Gestion de l'historique

## 🔧 Configuration

### Détection Faciale
Modèle disponible :
- SCRFD (Recommandé) : Équilibré
- RetinaFace : Rapide
- MTCNN : Précis
- BlazeFace : Ultra-rapide (mobile)

### Mode GPU
- ⚡ Performance : FPS élevés, qualité réduite
- ⚖️ Équilibré : Compromis qualité/vitesse
- 💎 Qualité : FPS réduits, meilleure qualité

### Cache et Buffer
- Cache TTL : 100ms à 2000ms (défaut: 500ms)
- Taille buffer : 3 à 30 frames (défaut: 6 frames)
- Stratégie de récupération configurable

## 🌐 Compatibilité

### Navigateurs Supportés
- ✅ Google Chrome 90+
- ✅ Microsoft Edge 90+
- ✅ Mozilla Firefox 88+
- ✅ Safari 15+

### Systèmes d'Exploitation
- ✅ Windows 10/11
- ✅ macOS 11+
- ✅ Linux (Ubuntu 20.04+, etc.)
- ✅ ChromeOS

### GPU
- NVIDIA GTX/RTX série
- AMD Radeon série
- Intel UHD/Iris Graphics
- Apple Silicon (M1/M2/M3)

## 📝 Développement

### Structure des Hooks

#### useMediaPipeFaceMesh
```typescript
const {
  isLoading,
  isLoaded,
  error,
  startDetection,
  stopDetection
} = useMediaPipeFaceMesh(
  videoElement,
  canvasElement,
  onResults,
  options
)
```

#### useTensorFlowFaceSwap
```typescript
const {
  isLoaded,
  isLoading,
  error,
  swapFaces,
  reset
} = useTensorFlowFaceSwap({
  intensity: 0.5,
  preserveExpression: true,
  blendMode: 'natural'
})
```

#### usePerformanceMetrics
```typescript
const {
  metrics,
  history,
  reset,
  getAverageMetrics,
  getPerformanceStatus
} = usePerformanceMetrics(500)
```

#### useMediaRecorder
```typescript
const {
  isRecording,
  formattedTime,
  recordings,
  screenshots,
  toggleRecording,
  takeScreenshot,
  downloadRecording,
  deleteRecording
} = useMediaRecorder({
  videoElement,
  canvasElement
})
```

## 🐛 Dépannage

### Problèmes Courants

**MediaPipe ne se charge pas**
- Vérifiez la connexion internet (charge les modèles depuis CDN)
- Assurez-vous que WebGL est activé dans le navigateur

**TensorFlow.js ne fonctionne pas**
- Vérifiez le support WebGL
- Assurez-vous qu'aucune extension bloque les scripts
- Essayez un autre navigateur

**Mauvaise performance**
- Réduisez la résolution d'entrée
- Désactivez le raffinement des landmarks
- Utilisez le mode "Performance" GPU
- Réduisez la fréquence de détection

**Webcam non détectée**
- Vérifiez les permissions du navigateur
- Assurez-vous qu'aucune autre application utilise la caméra
- Rafraîchissez la liste des périphériques

## 📄 Licence

Ce projet utilise les technologies suivantes :
- Next.js : MIT License
- MediaPipe : Apache 2.0 License
- TensorFlow.js : Apache 2.0 License

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :
1. Fork le projet
2. Créez une branche pour votre fonctionnalité
3. Commitez vos changements
4. Push vers la branche
5. Ouvrez une Pull Request

## 📞 Support

Pour questions ou problèmes :
- Ouvrez une issue sur le repository
- Consultez la documentation MediaPipe
- Consultez la documentation TensorFlow.js

## 🚀 Roadmap Future

- [ ] Intégration de modèles de face swap réels (InSwapper, SimSwap)
- [ ] Support multi-face swap
- [ ] Entraînement personnalisé de modèles
- [ ] Export en haute résolution
- [ ] Streaming vers plateformes (YouTube, Twitch, etc.)
- [ ] Filtres AR supplémentaires
- [ ] Mode portrait/landscape automatique
- [ ] Synchronisation audio-visuelle

---

**Développé avec ❤️ par Z.ai Code**
