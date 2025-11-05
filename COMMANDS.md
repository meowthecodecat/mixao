# Commandes Utiles - Mixao

## 🚀 Développement

### Démarrer le serveur
```bash
npm run dev
```
Accessible sur http://localhost:3000

### Arrêter le serveur
```bash
Ctrl + C
```

## 🏗️ Build & Production

### Build de production
```bash
npm run build
```

### Lancer en mode production
```bash
npm start
```

### Nettoyer le cache
```bash
# Windows
rmdir /s /q .next node_modules
npm install

# Linux/Mac
rm -rf .next node_modules
npm install
```

## 🧪 Tests

### Tests unitaires
```bash
npm test
```

### Tests unitaires en mode watch
```bash
npm test -- --watch
```

### Tests e2e (Playwright)
```bash
# Lancer d'abord le serveur
npm run dev

# Dans un autre terminal
npm run test:e2e
```

### Tests e2e avec interface
```bash
npm run test:e2e -- --ui
```

### Rapport des tests Playwright
```bash
npx playwright show-report
```

## 📝 Code Quality

### Formater le code
```bash
npm run format
```

### Vérifier le formatage
```bash
npx prettier --check .
```

### Linter (si configuré correctement)
```bash
npx eslint .
```

## 📦 Dépendances

### Installer toutes les dépendances
```bash
npm install
```

### Installer une nouvelle dépendance
```bash
npm install nom-du-package
```

### Installer une dépendance de dev
```bash
npm install -D nom-du-package
```

### Mettre à jour les dépendances
```bash
# Voir les packages obsolètes
npm outdated

# Mettre à jour un package
npm update nom-du-package

# Mettre à jour tout (attention)
npm update
```

### Auditer la sécurité
```bash
npm audit

# Corriger automatiquement
npm audit fix
```

## 🐳 Docker

### Build de l'image
```bash
docker build -t mixao .
```

### Lancer le container
```bash
docker run -p 3000:3000 --env-file .env.local mixao
```

### Lancer en arrière-plan
```bash
docker run -d -p 3000:3000 --env-file .env.local --name mixao-app mixao
```

### Voir les logs
```bash
docker logs mixao-app
```

### Arrêter le container
```bash
docker stop mixao-app
```

### Supprimer le container
```bash
docker rm mixao-app
```

## 🌐 Déploiement Vercel

### Premier déploiement
```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel
```

### Déploiement production
```bash
vercel --prod
```

### Voir les logs
```bash
vercel logs
```

### Lister les déploiements
```bash
vercel ls
```

### Variables d'environnement
```bash
# Ajouter une variable
vercel env add VARIABLE_NAME

# Lister les variables
vercel env ls
```

## 🔍 Debugging

### Voir les erreurs de build
```bash
npm run build 2>&1 | tee build.log
```

### Mode debug Next.js
```bash
NODE_OPTIONS='--inspect' npm run dev
```

### Analyser le bundle
```bash
# Installer l'outil
npm install -D @next/bundle-analyzer

# Dans next.config.ts, ajouter :
# const withBundleAnalyzer = require('@next/bundle-analyzer')({ enabled: true })

# Build avec analyse
npm run build
```

## 📊 Performance

### Lighthouse CLI
```bash
# Installer
npm install -g lighthouse

# Lancer l'audit
lighthouse http://localhost:3000 --view
```

### Analyser les performances
```bash
npm run build
npm start

# Puis dans Chrome DevTools > Lighthouse
```

## 🗄️ Base de Données (si ajoutée)

### Prisma (exemple)
```bash
# Générer le client
npx prisma generate

# Créer une migration
npx prisma migrate dev --name nom_migration

# Ouvrir Prisma Studio
npx prisma studio
```

## 📧 Test des Emails

### Tester l'envoi avec curl
```bash
curl -X POST http://localhost:3000/api/devis \
  -H "Content-Type: application/json" \
  -d '{
    "type": "bureaux",
    "surface": "200",
    "frequency": "hebdomadaire",
    "address": "54 rue Senouque",
    "city": "Buc",
    "name": "Test User",
    "email": "test@example.com",
    "phone": "0123456789",
    "consent": true,
    "honeypot": ""
  }'
```

## 🔧 Maintenance

### Vérifier les liens cassés
```bash
# Installer broken-link-checker
npm install -g broken-link-checker

# Scanner le site
blc http://localhost:3000 -ro
```

### Vérifier l'accessibilité
```bash
# Installer pa11y
npm install -g pa11y

# Tester une page
pa11y http://localhost:3000
```

### Générer le sitemap manuellement
```bash
npm run build
```
Le sitemap est généré automatiquement dans `public/sitemap.xml`

## 🎨 Assets

### Optimiser les images
```bash
# Installer sharp (déjà inclus)
npm install sharp

# Les images next/image sont automatiquement optimisées
```

## 📱 Test Mobile

### Avec ngrok
```bash
# Installer ngrok
npm install -g ngrok

# Exposer le serveur local
ngrok http 3000
```

## 🔐 Sécurité

### Vérifier les vulnérabilités
```bash
npm audit

# Voir les détails
npm audit --json
```

### Mettre à jour Next.js
```bash
npm install next@latest react@latest react-dom@latest
```

## 📝 Git

### Initialiser le repo (si pas déjà fait)
```bash
git init
git add .
git commit -m "Initial commit"
```

### Pusher vers GitHub
```bash
git remote add origin https://github.com/votre-username/mixao.git
git branch -M main
git push -u origin main
```

## 🆘 Urgence

### Site down ?
```bash
# Vérifier que le serveur tourne
curl http://localhost:3000

# Vérifier les ports occupés (Windows)
netstat -ano | findstr :3000

# Redémarrer le serveur
npm start
```

### Rollback rapide (Vercel)
```bash
vercel rollback
```

---

**Aide supplémentaire** : Consulter README.md et BEST_PRACTICES.md
