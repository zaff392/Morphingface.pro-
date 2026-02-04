# 🚀 Guide GitHub - Face Morphing Studio

*Guide complet pour pousser le projet sur GitHub*

---

## 📋 Pré-requis

Avant de commencer, assurez-vous d'avoir :

1. **Compte GitHub** : Créez un compte sur [github.com](https://github.com)
2. **Git installé** : Vérifiez avec `git --version`
3. **Bun installé** : Vérifiez avec `bun --version`
4. **SSH Key configurée** (optionnel mais recommandé)

---

## 🎯 Étape 1 : Préparer le Repository GitHub

### Option A : Via l'Interface Web (Recommandé)

1. Connectez-vous à [GitHub](https://github.com)
2. Cliquez sur le **+** → **New repository**
3. Remplissez les informations :
   ```
   Repository name: face-morphing-studio
   Description: 🎭 Application de morphing facial en temps réel avec Next.js 16
   Public/Private: [x] Private (recommandé)
   Initialize: [x] Add a README file
   ```
4. Cliquez sur **Create repository**

### Option B : Via GitHub CLI

```bash
# Installer GitHub CLI (si non installé)
npm install -g gh

# Authentifier
gh auth login

# Créer le repository
gh repo create face-morphing-studio \
  --description "🎭 Application de morphing facial en temps réel avec Next.js 16" \
  --private \
  --source=local \
  --remote=origin
```

---

## 🔄 Étape 2 : Connecter le Repository Local

### Méthode 1 : HTTPS (Plus simple)

```bash
# Ajouter le remote origin (remplacez USERNAME par votre pseudo GitHub)
git remote add origin https://github.com/USERNAME/face-morphing-studio.git

# Vérifier les remotes
git remote -v
```

### Méthode 2 : SSH (Plus sécurisé)

```bash
# Générer une clé SSH
ssh-keygen -t ed25519 -C "your_email@example.com"

# Copier la clé publique
cat ~/.ssh/id_ed25519.pub

# Ajouter la clé à GitHub (Settings → SSH and GPG keys → New SSH key)

# Ajouter le remote origin
git remote add origin git@github.com:USERNAME/face-morphing-studio.git
```

---

## 📤 Étape 3 : Pousser le Code sur GitHub

### Premier Push

```bash
# Vérifier le branch actuel
git branch

# Si sur 'main', tout va bien
# Si sur 'master', renommer en 'main' (convention moderne)
git branch -M main

# Pousser sur GitHub
git push -u origin main
```

### Si Erreur d'Authentication

```bash
# Pour HTTPS avec Personal Access Token
git remote set-url origin https://TOKEN@github.com/USERNAME/face-morphing-studio.git

# Pour SSH, vérifier la clé
ssh -T git@github.com
```

---

## 🎨 Étape 4 : Personnaliser le Repository GitHub

### Ajouter une Description détaillée

1. Allez sur votre repository GitHub
2. Cliquez sur l'icône ⚙️ → **Settings**
3. Dans la section "About", cliquez sur **Edit**
4. Copiez-collez cette description :

```
🎭 Face Morphing Studio

Application de morphing facial et face swap en temps réel avec interface en trois colonnes.

✨ Fonctionnalités principales:
- Détection faciale en temps réel avec MediaPipe
- Face swap avec TensorFlow.js
- Interface GPU optimisé avec cache intelligent
- Multi-enregistrement caméras
- Streaming professionnel (YouTube, Twitch, Facebook Live)
- Export Ultra HD (jusqu'à 8K)

🛠 Tech Stack:
- Next.js 16 + TypeScript 5
- React 19 + Framer Motion
- shadcn/ui + Radix UI
- Tailwind CSS 4
- MediaPipe + TensorFlow.js
- Prisma ORM + SQLite

📚 Documentation complète:
- Guide d'installation
- Architecture technique
- Liste des dépendances
```

### Ajouter une Image de Repository

1. **Créer/Choisir une image** (optionnel)
2. Formats recommandés : PNG, JPG ou SVG (max 10MB)
3. Idéalement : Capture d'écran de l'interface en action

### Définir des Topics

Ajoutez ces tags pour améliorer la découvrabilité :
```
face-morphing
face-swap
computer-vision
mediapipe
tensorflow-js
nextjs
react
webcam
real-time
gpu-accelerated
video-processing
```

### Activer GitHub Actions (Optionnel)

Créez le fichier `.github/workflows/ci.yml` :

```yaml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Bun
      uses: oven-sh/setup-bun@v2
      with:
        bun-version: latest
    
    - name: Install dependencies
      run: bun install
    
    - name: Run linter
      run: bun run lint
    
    - name: Build
      run: bun run build
    
    - name: Type check
      run: bunx tsc --noEmit
```

---

## 🏷️ Étape 5 : Ajouter un Badges README

Ajoutez ces badges au début de votre README.md :

```markdown
![Face Morphing Studio](https://img.shields.io/badge/version-1.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Stars](https://img.shields.io/github/stars/USERNAME/face-morphing-studio?style=social)
```

---

## 🔒 Étape 6 : Sécuriser le Repository

### Activer les Branch Protections

1. **Settings** → **Branches**
2. **Branch name pattern** : `main`
3. ✅ **Require pull request before merging**
4. ✅ **Require approvals** : 1 review minimum
5. ✅ **Dismiss stale PR approvals when new commits are pushed**

### Activer les Options de Sécurité

1. **Settings** → **Security**
2. **Enable Dependabot alerts** : ✅
3. **Enable secret scanning** : ✅
4. **Enable vulnerability alerts** : ✅

---

## 📌 Étape 7 : Créer un Tag de Release

```bash
# Créer un tag annoté
git tag -a v1.0.0 -m "Première version stable"

# Pousser le tag
git push origin v1.0.0
```

Puis sur GitHub :
1. Allez sur **Releases** → **Draft a new release**
2. Sélectionnez le tag `v1.0.0`
3. Remplissez :
   - **Release title** : v1.0.0 - First Stable Release
   - **Description** : Notes de release (features, fixes, breaking changes)
4. Attachez les assets (optionnel)
5. Cliquez sur **Publish release**

---

## 🌍 Étape 8 : Documentation

### Créer un Wiki GitHub (Optionnel)

1. Allez sur le repository
2. Cliquez sur l'icône **Wiki**
3. Créez ces pages :
   - **Installation** : Guide détaillé
   - **Troubleshooting** : Solutions aux problèmes communs
   - **API Reference** : Documentation des hooks
   - **Contributing** : Guide pour les contributeurs

### Créer une Page GitHub (Optionnel)

1. **Settings** → **Pages**
2. Choisissez une source :
   - **Branch** : Utiliser la branche `gh-pages`
   - Ou **Upload** : Uploader un site statique
3. Les pages seront accessibles à : `https://USERNAME.github.io/face-morphing-studio`

---

## 🚨 Dépannage GitHub

### Erreur : "Permission denied (publickey)"

```bash
# Cause : Mauvaise authentification ou clé SSH non configurée
# Solution 1 : Ré-authentifier
gh auth login

# Solution 2 : Vérifier la clé SSH
ssh -T git@github.com
```

### Erreur : "Updates were rejected"

```bash
# Cause : Conflit de branches, le remote a des commits en plus
# Solution : Pull d'abord
git pull origin main --rebase
git push origin main
```

### Erreur : "refspec master does not match"

```bash
# Cause : Nom de branche différent (main vs master)
# Solution : Renommer la branche locale
git branch -M main
```

### Erreur : "remote: Repository not found"

```bash
# Cause : Repository incorrect ou permissions insuffisantes
# Solution 1 : Vérifier l'URL du remote
git remote -v

# Solution 2 : Vérifier les permissions sur GitHub
# Repository → Settings → Collaborators → Add people
```

---

## 📝 Checklist Avant le Premier Push

- [ ] README.md complet avec installation
- [ ] DEPENDENCIES.md avec toutes les dépendances
- [ ] ARCHITECTURE.md avec architecture technique
- [ ] LICENSE (MIT ou autre)
- [ ] .gitignore configuré
- [ ] Variables d'environnement dans .env.example
- [ ] Pas de secrets hardcodés (utilisez .env)
- [ ] Code linté sans erreurs (`bun run lint`)
- [ ] Tests passent (si applicables)
- [ ] Build réussi (`bun run build`)
- [ ] Pas de fichiers sensibles dans le repo
- [ ] Changelog ajouté
- [ ] Tags/releases versionnés

---

## 🎯 Bonnes Pratiques GitHub

### Commits

```bash
# Format recommandé
type(scope): subject

# Exemples
feat(face-swap): Add TensorFlow.js integration
fix(camera): Resolve mediaPipe import error
docs(readme): Add installation guide
refactor(hooks): Optimize performance monitoring hook
style(ui): Update button components
test(performance): Add unit tests for metrics

# Exemple complet
git commit -m "feat(face-swap): Add TensorFlow.js integration for real-time morphing

- Implement face swap pipeline
- Add GPU caching for performance
- Support multiple fusion modes"
```

### Pull Requests

```bash
# Titre du PR
feat: Add streaming support

# Description du PR
## Description
Ajoute le support du streaming RTMP vers YouTube, Twitch et Facebook Live.

## Changes
- Composant StreamingConfig avec configuration RTMP
- Intégration MediaRecorder API
- Support des métadonnées de stream
- Indicateurs de spectateurs et durée

## Testing
- [ ] Testé localement
- [ ] Testé sur Chrome, Firefox, Safari
- [ ] Validé avec ESLint

## Screenshots
[Screenshot 1]
[Screenshot 2]
```

---

## 🔗 Liens Utiles

- [GitHub Documentation](https://docs.github.com)
- [GitHub CLI](https://cli.github.com/manual/)
- [GitHub Actions Documentation](https://docs.github.com/actions)
- [GitHub Pages](https://pages.github.com/)
- [Git Handbook](https://git-scm.com/book/en/v2)

---

## ✅ Validation Post-Push

Après avoir poussé sur GitHub, validez :

### 1. Repository Settings
```bash
# Vérifier :
- [ ] Visibility correcte (public/private)
- [ ] Description complète
- [ ] Topics ajoutés
- [ ] License définie
- [ ] Branch protection activée
- [ ] Security alerts activées
```

### 2. Files & Documentation
```bash
# Vérifier :
- [ ] README.md visible sur la page du repo
- [ ] LICENSE affiché correctement
- [ ] Tous les fichiers de documentation sont là
- [ ] Pas de fichiers sensibles exposés (.env, logs, etc.)
```

### 3. Actions & CI
```bash
# Vérifier :
- [ ] GitHub Actions passent
- [ ] Badge CI visible sur README
- [ ] Pas d'erreurs de build
```

---

## 🎉 Félicitations !

Votre projet est maintenant sur GitHub et accessible au monde !

**Prochaines étapes suggérées :**
1. Créer un site de démonstration (Vercel, Netlify)
2. Publier sur NPM (si c'est un package réutilisable)
3. Annoncer sur les réseaux sociaux
4. Soumettre aux répertoires (Awesome Next.js, Awesome Computer Vision)

---

*Guide GitHub v1.0 - Face Morphing Studio*
