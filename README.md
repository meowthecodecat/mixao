# Mixao - Site Vitrine Professionnel

Site vitrine production-ready pour Mixao, entreprise de nettoyage professionnel B2B en Île-de-France. **Dark mode permanent** avec animations fluides et micro-interactions soignées.

## 🚀 Stack Technique

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript strict
- **Styling**: Tailwind CSS v4 (dark mode permanent)
- **SEO**: next-seo, next-sitemap, JSON-LD Schema.org
- **Validation**: Zod v4
- **Email**: Resend
- **Analytics**: Plausible (sans cookie, RGPD-friendly)
- **Tests**: Vitest (unit) + Playwright (e2e)
- **DevOps**: Docker standalone, Vercel-ready

## 🎨 Design & UX

- **Dark mode permanent** : Palette sombre soignée avec variables CSS adaptatives
- **Animations fluides** : Scroll-reveal, hover elevations, micro-interactions
- **Transitions douces** : Couleurs, fonds, ombres avec easing cubic-bezier
- **Accessibilité** : Focus visible (accent-500), respect prefers-reduced-motion
- **Performance** : Turbopack dev, preconnect Plausible, images AVIF/WebP

## 📋 Prérequis

- Node.js 18+ 
- npm ou pnpm

## 🛠️ Installation

```bash
# Cloner le repository
git clone <repo-url>
cd mixao

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env.local
```

## ⚙️ Configuration

Éditer `.env.local` avec vos valeurs :

```env
RESEND_API_KEY=re_your_api_key_here
LEADS_TO=joaquim@mixao.fr
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=mixao.fr
```

### Obtenir une clé API Resend

1. Créer un compte sur [resend.com](https://resend.com)
2. Aller dans Settings > API Keys
3. Créer une nouvelle clé API
4. Copier la clé dans `RESEND_API_KEY`

## 🚦 Développement

```bash
# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000
```

## 🧪 Tests

```bash
# Tests unitaires
npm run test

# Tests e2e (Playwright)
npm run test:e2e

# Générer le rapport Playwright
npx playwright show-report
```

## 🏗️ Build & Production

```bash
# Build de production
npm run build

# Lancer en production
npm start
```

## 📊 Audit Lighthouse

Pour vérifier les performances SEO :

```bash
# Build du projet
npm run build

# Lancer en production
npm start

# Dans Chrome DevTools:
# 1. Ouvrir http://localhost:3000
# 2. F12 > Lighthouse
# 3. Générer le rapport (Performance, SEO, Accessibility, Best Practices)
```

**Objectifs** : Score ≥ 95 sur tous les critères

## 🐳 Docker

```bash
# Build de l'image
docker build -t mixao .

# Lancer le container
docker run -p 3000:3000 --env-file .env.local mixao
```

## 🌐 Déploiement Vercel

### Via CLI

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Production
vercel --prod
```

### Via GitHub

1. Pusher le code sur GitHub
2. Importer le projet sur [vercel.com](https://vercel.com)
3. Configurer les variables d'environnement dans Settings
4. Déployer automatiquement à chaque push

### Variables d'environnement Vercel

Ajouter dans Project Settings > Environment Variables :

- `RESEND_API_KEY`
- `LEADS_TO`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`

## 📁 Structure du Projet

```
mixao/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── services/          # Pages services
│   ├── zones/             # Zones d'intervention
│   ├── devis/             # Formulaire devis
│   ├── contact/           # Contact
│   ├── mentions-legales/  # Mentions légales
│   ├── rgpd/              # RGPD
│   └── api/               # API Routes
│       └── devis/         # Endpoint envoi devis
├── components/            # Composants React
│   ├── forms/            # Formulaires
│   ├── layout/           # Header, Footer
│   └── seo/              # Composants SEO
├── config/               # Configuration
│   └── site.ts          # Config du site
├── lib/                  # Utilitaires
│   ├── schema.ts        # Schémas JSON-LD
│   ├── validations.ts   # Validations Zod
│   └── rate-limit.ts    # Rate limiting
├── tests/               # Tests
│   ├── unit/           # Tests unitaires
│   └── e2e/            # Tests Playwright
└── types/              # Types TypeScript
```

## 🎨 Identité Visuelle

### Couleurs

```css
--brand-900: #0E2F56  /* Bleu principal */
--brand-300: #2DA9E8  /* Bleu clair */
--accent-500: #3ED6A6 /* Accent conversion */
--gray-700: #4B5563  /* Texte */
```

### Typographies

- **Titres** : Poppins SemiBold
- **Texte** : Inter Regular

## 🔍 SEO

### Optimisations incluses

- ✅ Métadonnées Open Graph et Twitter Cards
- ✅ Schémas JSON-LD (Organization, LocalBusiness, Service)
- ✅ Sitemap.xml généré automatiquement
- ✅ Robots.txt configuré
- ✅ Balises canoniques
- ✅ Structure H1-H6 sémantique
- ✅ Attributs alt sur images
- ✅ Lang="fr" sur HTML

### Pages optimisées

- `/` - Page d'accueil
- `/services` - Liste des services
- `/services/[slug]` - Détail service avec FAQ
- `/zones` - Zones d'intervention (SEO local)

## 🔒 Sécurité & RGPD

- Anti-spam : Honeypot + délai minimal
- Rate limiting sur API routes
- Validation stricte des données (Zod)
- Consentement utilisateur obligatoire
- Analytics sans cookie (Plausible)
- Pages RGPD et Mentions légales

## 📝 Scripts disponibles

```bash
npm run dev          # Développement
npm run build        # Build production
npm start            # Lancer production
npm run lint         # ESLint
npm run format       # Prettier
npm test             # Tests unitaires
npm run test:e2e     # Tests e2e
```

## 🐛 Debugging

### Erreurs communes

**Port 3000 déjà utilisé**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill
```

**Erreur Resend API**
- Vérifier `RESEND_API_KEY` dans `.env.local`
- Vérifier le domaine d'envoi dans Resend dashboard

**Erreurs TypeScript**
```bash
# Nettoyer et reconstruire
rm -rf .next node_modules
npm install
npm run build
```

## 📞 Support

Pour toute question : joaquim@mixao.fr

## 📄 Licence

Propriété de Mixao. Tous droits réservés.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
