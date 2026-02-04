# 🏗 Architecture - Face Morphing Studio

*Architecture technique détaillée de l'application*

---

## 📐 Vue d'Ensemble

```
┌─────────────────────────────────────────────────────────────────────┐
│                    Face Morphing Studio                        │
│              (Interface 3 Colonnes en Temps Réel)        │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
        ┌─────────────────┼─────────────────┐
        ↓                 ↓                 ↓
┌───────────┐    ┌───────────┐   ┌───────────┐
│ Colonne 1 │    │ Colonne 2 │   │ Colonne 3 │
│ Sources   │    │ Pipeline   │   │ Sortie   │
│ & Contrôles│    │ & Perf    │   │ & Vision  │
└───────────┘    └───────────┘   └───────────┘
```

---

## 🎯 Objectifs Architecturaux

### Principes Fondamentaux

1. **Performance GPU Maximale** : Utilisation intensive du GPU pour le traitement en temps réel
2. **Interface Réactive** : Mise à jour instantanée de l'UI sans latence perceptible
3. **Séparation des Préoccupations** : Frontend clair, Backend API, Base de données
4. **Scalabilité** : Support multi-caméras, multi-utilisateurs, streaming
5. **Accessibilité** : Interface WCAG AA compliant avec navigation clavier

### Contraintes Techniques

- **Latence < 100ms** pour feedback utilisateur en temps réel
- **FPS ≥ 30** pour expérience fluide
- **Utilisation VRAM < 2GB** pour compatibilité GPU moyenne
- **Memory leaks** : Gestion rigoureuse avec cleanup automatique

---

## 📁 Structure du Projet

### Arborescence Complète

```
face-morphing-studio/
│
├── 📄 Documentation
│   ├── README.md                          # Documentation principale
│   ├── DEPENDENCIES.md                   # Liste des dépendances
│   ├── ARCHITECTURE.md                  # Ce fichier
│   └── LICENSE                           # License MIT
│
├── 📦 src/
│   │
│   ├── 🎨 components/                    # Composants React réutilisables
│   │   │
│   │   ├── ui/                            # shadcn/ui - Composants primitifs
│   │   │   ├── button.tsx                 # Boutons avec variants
│   │   │   ├── card.tsx                   # Cartes avec header/content
│   │   │   ├── dialog.tsx                 # Dialogues modales
│   │   │   ├── input.tsx                  # Champs de saisie
│   │   │   ├── select.tsx                 # Sélecteurs déroulants
│   │   │   ├── slider.tsx                 # Curseurs pour valeurs numériques
│   │   │   ├── switch.tsx                 # Interrupteurs on/off
│   │   │   ├── tabs.tsx                   # Onglets
│   │   │   ├── badge.tsx                  # Badges d'état
│   │   │   ├── separator.tsx               # Séparateurs visuels
│   │   │   ├── progress.tsx               # Barres de progression
│   │   │   ├── toast.tsx                  # Notifications toast
│   │   │   └── ... (autres composants)
│   │   │
│   │   ├── PerformanceCharts.tsx          # Graphiques de performance temps réel
│   │   ├── StreamingConfig.tsx           # Configuration RTMP streaming
│   │   ├── MultiCameraRecorder.tsx        # Multi-enregistrement caméras
│   │   ├── UltraHDExport.tsx             # Export vidéo Ultra HD
│   │   └── ... (autres composants métier)
│   │
│   ├── 🎣 hooks/                         # Custom React hooks
│   │   │
│   │   ├── useMediaPipeFaceMesh.ts      # Hook MediaPipe Face Mesh
│   │   │   ├── useMediaRecorder.ts          # Hook enregistrement MediaRecorder API
│   │   │   ├── usePerformanceMetrics.ts    # Monitoring FPS, GPU, CPU
│   │   │   ├── usePerformanceHistory.ts    # Historique des métriques
│   │   │   ├── useTensorFlowFaceSwap.ts   # Hook TensorFlow.js pour face swap
│   │   │   ├── useARFilters.ts            # Filtres AR en temps réel
│   │   │   └── ... (autres hooks)
│   │
│   ├── 📚 lib/                           # Bibliothèques utilitaires
│   │   │
│   │   ├── morphingPresets.ts        # Presets de morphing facial
│   │   ├── utils.ts                   # Fonctions utilitaires générales
│   │   ├── cn.ts                      # ClassNames merger (clsx)
│   │   └── ... (autres utilitaires)
│   │
│   ├── 🚀 app/                           # Next.js App Router
│   │   │
│   │   ├── page.tsx                   # Page principale - Interface 3 colonnes
│   │   ├── layout.tsx                  # Layout racine avec Header/Footer
│   │   ├── globals.css                # Styles globaux Tailwind
│   │   └── ... (autres routes)
│   │
│   └── styles/                         # Styles supplémentaires
│       ├── animations.css              # Animations personnalisées
│       └── custom.css                 # Styles CSS custom
│
├── 💾 prisma/                            # Base de données Prisma
│   ├── schema.prisma                  # Schéma de base de données
│   ├── migrations/                     # Migrations base de données
│   └── seed.ts                        # Données initiales (optionnel)
│
├── ⚙️ mini-services/                     # Micro-services backend
│   ├── websocket-service/              # Service WebSocket temps réel
│   └── ... (autres micro-services)
│
├── 📄 public/                            # Assets statiques
│   ├── images/                       # Images, icônes
│   ├── fonts/                        # Polices web
│   └── ... (autres assets)
│
├── ⚙️ Configuration
│   ├── next.config.ts                 # Configuration Next.js
│   ├── tailwind.config.ts             # Configuration Tailwind CSS
│   ├── tsconfig.json                  # Configuration TypeScript
│   ├── .env.local                     # Variables d'environnement (gitignored)
│   └── package.json                   # Scripts et dépendances
│
└── 🗂️ Autres
    ├── .gitignore                    # Fichiers ignorés par Git
    ├── eslint.config.js               # Configuration ESLint
    └── prettier.config.js             # Configuration Prettier (optionnel)
```

---

## 🔄 Pipeline de Traitement GPU

### Architecture du Pipeline

```
┌─────────────────────────────────────────────────────────────────────┐
│                  Pipeline de Traitement GPU                   │
│              (Turbopack + WebGPU/WebGL)                   │
└─────────────────────────────────────────────────────────────────────┘
                              ↓
    ┌───────────┐    ┌────────────┐    ┌──────────┐    ┌──────────┐
    │  Webcam   │───→│ Décodeur   │───→│ Pré-traitement │───→│ Cache    │
    └───────────┘    └────────────┘    └──────────┘    └──────────┘
                                           ↓
                            ┌──────────────┐
                            │ Détection    │───→ Landmarks 468 pts
                            │  Faciale     │      (MediaPipe)
                            │  Face Mesh   │      3D + 2D
                            └──────────────┘
                                           ↓
                            ┌──────────────┐
                            │ Alignement  │───→ Normalisation
                            │             │      Rotation
                            └──────────────┘
                                           ↓
                            ┌──────────────┐
                            │ Face Swap   │───→ Morphing
                            │   TF.js     │      Fusion
                            └──────────────┘         ↓
                                           ↓
                            ┌──────────────┐
                            │Post-traitement│───→ Lissage
                            │             │      Correction couleur
                            └──────────────┘
                                           ↓
                            ┌──────────────┐
                            │  Encodeur   │───→ MP4/WebM
                            │             │      H.264/H.265
                            └──────────────┘
                                           ↓
                            ┌──────────────┐
                            │   Sortie   │───→ Canvas/WebGL
                            └──────────────┘         ↓
                                           ↓
                            ┌──────────────┐
                            │  Display    │
                            └──────────────┘
```

### Étapes du Pipeline

1. **Capture** (1-5ms)
   - MediaDevices API → getUserMedia()
   - Configuration résolution/FPS
   - Stream acquisition

2. **Décodage** (10-15ms)
   - Video decoder (hardware accéléré)
   - Conversion YUV → RGB
   - Upload texture GPU

3. **Pré-traitement** (5-10ms)
   - Normalisation 0-255
   - Redimensionnement (bilinear)
   - Histogramme égalisation

4. **Détection Faciale** (20-30ms)
   - MediaPipe Face Mesh
   - Extraction 468 landmarks (3D + 2D)
   - Confidence score calculation

5. **Alignement** (5-10ms)
   - Matrice de transformation
   - Normalisation spatiale
   - Rotation/scale correction

6. **Face Swap** (25-40ms)
   - TensorFlow.js inference
   - Encodage visage source
   - Encodage visage cible
   - GAN generator pour fusion
   - Morphing interpolation

7. **Post-traitement** (5-10ms)
   - Bilateral filter (réduction bruit)
   - Color correction
   - Seam blending

8. **Encodage** (8-12ms)
   - H.264/H.265 encoder
   - Bitrate adaptatif
   - Keyframe interval

9. **Affichage** (1-3ms)
   - Canvas 2D/WebGL render
   - VSync synchronization
   - Display refresh

**Latence Totale** : ~80-110ms à 30 FPS

---

## 💾 Système de Cache

### Architecture de Cache

```
┌─────────────────────────────────────────────────────────────┐
│                 Système de Cache Hiérarchique       │
└─────────────────────────────────────────────────────────────┘
                              ↓
        ┌───────────┬───────────┬───────────┐
        ↓           ↓           ↓           ↓
   ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
   │   L1  │ │   L2  │ │   L3  │ │  Disk   │
   │ (RAM) │ │ (VRAM) │ │ (Disk) │ │ Cache  │
   └────────┘ └────────┘ └────────┘ └────────┘
```

### Niveaux de Cache

**L1 - RAM (Rapide)**
- Cache de détection faciale : 100-500ms TTL
- Cache de landmarks : Réutilisation si variation < 5%
- Cache d'images uploadées : 5 dernières images

**L2 - VRAM (GPU)**
- Modèles TensorFlow.js pré-chargés
- Tensors réutilisables
- Texture cache pour WebGL/WebGPU

**L3 - Disk (Persistant)**
- Presets utilisateur enregistrés
- Historique d'enregistrements
- Modèles téléchargés et cachés

### Stratégies de Cache

```typescript
// Cache de Détection Faciale
interface FaceDetectionCache {
  landmarks: number[][];
  confidence: number;
  timestamp: number;
  isValid(): boolean;  // Validation TTL
}

// Invalidation automatique
if (movement > 10%) {
  invalidateCache();  // Nouvelle détection requise
}
```

---

## 📊 Gestion d'État

### Architecture d'État

```
┌─────────────────────────────────────────────────────────────┐
│              Gestion d'État Distribuée                │
└─────────────────────────────────────────────────────────────┘
                              ↓
        ┌─────────────────┬─────────────────┐
        ↓                 ↓                 ↓
   ┌───────────┐    ┌───────────┐   ┌───────────┐
   │ Zustand   │    │ TanStack   │   │ React     │
   │ Store     │    │ Query     │   │ State     │
   │ (Client)  │    │ (Server)   │   │ (Local)   │
   └───────────┘    └───────────┘   └───────────┘
```

### Zustand - Client State

```typescript
// stores/theme-store.ts
interface ThemeStore {
  isDark: boolean;
  toggleTheme: () => void;
}

// stores/camera-store.ts
interface CameraStore {
  selectedCamera: string | null;
  isActive: boolean;
  resolution: string;
  fps: number;
}

// stores/morphing-store.ts
interface MorphingStore {
  intensity: number;
  fusionType: 'natural' | 'complete' | 'humorous';
  activeFilter: string | null;
}
```

### TanStack Query - Server State

```typescript
// queries/usePerformance.ts
export function usePerformanceMetrics() {
  return useQuery({
    queryKey: ['performance'],
    queryFn: fetchPerformanceMetrics,
    refetchInterval: 500,  // Refresh toutes les 500ms
  });
}

// queries/useRecordings.ts
export function useRecordings() {
  return useInfiniteQuery({
    queryKey: ['recordings'],
    queryFn: fetchRecordings,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });
}
```

---

## 💾 Base de Données

### Schéma Prisma

```prisma
// prisma/schema.prisma

model User {
  id            String   @id @default(cuid())
  email         String?  @unique
  name          String
  preferences   Json?   // { theme, language, ... }
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Recording {
  id          String   @id @default(cuid())
  userId      String
  title       String?
  duration    Int
  resolution  String   // 1080p, 4K, etc.
  filePath    String
  fileSize    BigInt
  createdAt   DateTime @default(now())
  
  user        User     @relation(fields: [userId], references: [id])
}

model Preset {
  id          String   @id @default(cuid())
  userId      String?
  name        String
  type        String   // morphing, filter, style
  config      Json     // Configuration du preset
  isDefault   Boolean  @default(false)
  createdAt   DateTime @default(now())
  
  user        User?    @relation(fields: [userId], references: [id])
}
```

### Types de Requêtes

**CRUD Operations**
- Create : `prisma.recording.create()`
- Read : `prisma.recording.findMany()`
- Update : `prisma.recording.update()`
- Delete : `prisma.recording.delete()`

**Queries Complexes**
- Filtrage : `where: { userId, createdAt: { gte: date } }`
- Pagination : `skip, take`, `orderBy`
- Agrégation : `_count`, `_sum`

---

## 🔄 Flux de Données

### Flux d'Application

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│ Capture   │────▶│ Traitement│────▶│  Fusion   │────▶│ Affichage │
│ Webcam   │     │  GPU     │     │  Face     │     │  Canvas   │
└──────────┘     └──────────┘     └──────────┘     └──────────┘
     │                  │                 │                 │
     └──────────────────┴─────────────────┴─────────────────┘
                              ↓
                     ┌──────────┐
                     │   Cache   │
                     │  State   │
                     └──────────┘
```

### Cycles de Mise à Jour

**Cycle d'Animation** (60 FPS)
```typescript
function animationLoop() {
  // 1. Capture frame
  const frame = captureVideoFrame();
  
  // 2. Traiter (GPU)
  const processed = await processOnGPU(frame);
  
  // 3. Détection (MediaPipe)
  const landmarks = await detectFaces(processed);
  
  // 4. Fusion (TensorFlow)
  const result = await faceSwap(source, landmarks);
  
  // 5. Rendu
  render(result);
  
  // 6. Loop
  requestAnimationFrame(animationLoop);
}
```

**Cycle de State Update**
```typescript
// User interaction → Local state (React)
setSelectedCamera(cameraId);

// Side effect → Server state (TanStack Query)
useEffect(() => {
  refetchPerformanceMetrics();
}, [selectedCamera]);

// Server state → UI update
const { data: metrics } = usePerformanceMetrics();
// Rendering with metrics...
```

---

## 🚀 Optimisation de Performance

### Techniques d'Optimisation

#### 1. Code Splitting
```typescript
// Lazy loading des composants lourds
const StreamingConfig = dynamic(() => import('@/components/StreamingConfig'), {
  loading: () => <Skeleton />,
  ssr: false
});

const MultiCameraRecorder = dynamic(() => import('@/components/MultiCameraRecorder'), {
  loading: () => <Skeleton />,
  ssr: false
});
```

#### 2. Memoization
```typescript
// React.memo pour éviter les re-rendus inutiles
export const PerformanceCharts = React.memo(({ metrics }) => {
  // Render optimisé...
}, (prevProps, nextProps) => {
  // Custom comparison pour éviter re-rendu si metrics identiques
  return prevProps.metrics.fps === nextProps.metrics.fps;
});
```

#### 3. Virtualization
```typescript
// React Window pour longues listes
import { FixedSizeList as List } from 'react-window';

<List
  height={600}
  itemCount={recordings.length}
  itemSize={80}
  width="100%"
>
  {RecordingCard}
</List>
```

#### 4. Web Workers
```typescript
// Offload calculs lourds
const worker = new Worker('/workers/tensorflow-worker.js');
worker.postMessage({ frame, landmarks });
worker.onmessage = (e) => {
  const result = e.data;
  updateUI(result);
};
```

#### 5. GPU Acceleration
```typescript
// WebGL/WebGPU pour TensorFlow
const backend = await tf.setBackend('webgl');
await tf.ready();

// Pré-chargement des modèles
const model = await tf.loadLayersModel('/models/inswapper');
await model.executeAsync(input);
```

### Profiling & Monitoring

```typescript
// Performance Observer API
const perfObserver = new PerformanceObserver((list) => {
  list.forEach(entry => {
    console.log(`${entry.name}: ${entry.duration}ms`);
  });
});

perfObserver.observe({ entryTypes: ['measure'], buffered: true });
```

---

## 🔒 Sécurité

### Mesures de Sécurité

#### 1. Authentification
```typescript
// NextAuth.js configuration
export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    jwt: async ({ token }) => {
      // Validation JWT
      return { ...token, role: token.role };
    },
  },
  session: async ({ session, token }) => {
      // Validation session
      return { ...session, user: token.user };
    }
}
```

#### 2. Validation d'Entrée
```typescript
// Zod schema validation
const uploadSchema = z.object({
  file: z.instanceof(File),
  maxSize: z.number().max(10 * 1024 * 1024),  // 10MB
  mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
});

// Validation côté serveur également requise
```

#### 3. Protection XSS
```typescript
// Sanitisation Markdown/HTML
import { DOMPurify } from 'isomorphic-dompurify';

const sanitizedHTML = DOMPurify.sanitize(markdown);

// React sécurise par défaut (React.createElement)
```

#### 4. CSP Headers
```typescript
// next.config.ts
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; script-src 'self' 'unsafe-eval';"
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  }
];
```

---

## 🌍 Internationalisation (i18n)

### Configuration next-intl

```typescript
// src/i18n/request.ts
import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => {
  return {
    messages: (await import(`../messages/${locale}.json`)).default,
    timeZone: 'Europe/Paris',
    now: new Date()
  };
});
```

### Messages par Langue

```json
// src/messages/fr.json
{
  "app.title": "Face Morphing Studio",
  "nav.camera": "Caméra",
  "nav.settings": "Paramètres",
  "camera.start": "Démarrer",
  "camera.stop": "Arrêter"
}

// src/messages/en.json
{
  "app.title": "Face Morphing Studio",
  "nav.camera": "Camera",
  "nav.settings": "Settings",
  "camera.start": "Start",
  "camera.stop": "Stop"
}
```

---

## 🧪 Tests

### Stratégie de Tests

```
Unit Tests (Jest/Vitest)
├── Components UI
├── Custom Hooks
├── Utils Functions
└── TypeScript Types

Integration Tests
├── API Routes
├── Database Operations
└── External Services

E2E Tests (Playwright)
├── Critical User Flows
│   ├── Face swap flow
│   ├── Recording flow
│   └── Streaming flow
└── Cross-browser testing
```

---

## 🚀 Déploiement

### Architecture de Déploiement

```
┌─────────────────────────────────────────────────────────────┐
│                  Architecture de Déploiement              │
└─────────────────────────────────────────────────────────────┘
                              ↓
        ┌─────────────────┬─────────────────┐
        ↓                 ↓                 ↓
   ┌───────────┐    ┌───────────┐   ┌───────────┐
   │   CDN     │    │  Server   │   │  Edge CDN │
   │ (Vercel)  │    │ (Node.js) │   │  (Cloudflare) │
   └───────────┘    └───────────┘   └───────────┘
```

### Options de Déploiement

**Vercel (Recommandé)**
- Zero configuration
- Automatic SSL
- Global Edge Network
- Serverless Functions

**Docker**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

**Kubernetes**
```yaml
# k8s/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: face-morphing-studio
spec:
  replicas: 3
  selector:
    matchLabels:
      app: face-morphing
  template:
    spec:
      containers:
      - name: app
        image: face-morphing-studio:latest
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
```

---

## 📈 Monitoring & Observabilité

### Métriques Collectées

**Frontend**
- Page Load Time
- Time to Interactive (TTI)
- FPS Monitor
- Error Tracking (Sentry)

**Backend**
- API Response Times
- Database Query Performance
- Memory Usage
- CPU Utilization

**Business**
- Active Users
- Sessions Duration
- Features Used
- Recording Stats

### Logs Structurés

```json
{
  "timestamp": "2024-01-15T10:30:00Z",
  "level": "info",
  "context": "face_detection",
  "userId": "user_123",
  "data": {
    "faces_detected": 1,
    "confidence": 0.95,
    "processing_time_ms": 25
  }
}
```

---

## 🔄 Mise à l'Échelle

### Stratégies de Scalabilité

**Horizontale**
- Load Balancing multi-serveurs
- Database sharding
- CDN global

**Verticale**
- GPU instances autoscaling
- Optimisation du pipeline
- Caching aggressif

---

*Architecture documentée - Face Morphing Studio v1.0*
