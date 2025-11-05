# Guide de Démarrage Rapide - Mixao

## Installation Express (5 minutes)

### 1. Installation des dépendances

```bash
npm install
```

### 2. Configuration des variables d'environnement

Copier le fichier `.env.example` en `.env.local` :

```bash
cp .env.example .env.local
```

Éditer `.env.local` et mettre à jour les valeurs :

```env
RESEND_API_KEY=re_your_resend_api_key
LEADS_TO=joaquim@mixao.fr
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=mixao.fr
```

**Note** : Pour obtenir une clé Resend :
1. Créer un compte sur https://resend.com
2. Aller dans Settings > API Keys
3. Créer une nouvelle clé
4. La copier dans `RESEND_API_KEY`

### 3. Lancement du serveur de développement

```bash
npm run dev
```

Ouvrir http://localhost:3000

## Test du Formulaire de Devis

1. Aller sur http://localhost:3000/devis
2. Remplir le formulaire en 4 étapes
3. Valider l'envoi
4. Vérifier la réception de l'email à l'adresse configurée dans `LEADS_TO`

## Build de Production

```bash
# Build
npm run build

# Lancement production
npm start
```

## Tests

```bash
# Tests unitaires
npm test

# Tests e2e (nécessite le serveur en cours d'exécution)
npm run test:e2e
```

## Structure des Pages Principales

- `/` - Page d'accueil avec Hero, témoignages, services
- `/services` - Liste des services
- `/services/nettoyage-bureaux` - Détail service bureaux
- `/services/nettoyage-copropriete` - Détail service copropriétés
- `/services/nettoyage-commerce` - Détail service commerces
- `/zones` - Zones d'intervention
- `/devis` - Formulaire de devis multi-étapes
- `/contact` - Page contact
- `/mentions-legales` - Mentions légales
- `/rgpd` - Politique RGPD

## Personnalisation

### Changer les couleurs

Éditer `tailwind.config.ts` :

```typescript
colors: {
  brand: {
    900: '#0E2F56',  // Bleu principal
    300: '#2DA9E8',  // Bleu clair
  },
  accent: {
    500: '#3ED6A6',  // Accent CTA
  },
}
```

### Modifier le contenu

- **Site config** : `config/site.ts`
- **Services** : `app/services/[slug]/page.tsx`
- **Zones** : `app/zones/page.tsx`

### Ajouter un nouveau service

1. Éditer `app/services/[slug]/page.tsx`
2. Ajouter l'objet dans `servicesData`
3. Le build génèrera automatiquement la page

## Déploiement Rapide sur Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel

# Déploiement production
vercel --prod
```

N'oubliez pas de configurer les variables d'environnement dans Vercel Dashboard.

## Checklist Avant Production

- [ ] Configurer `RESEND_API_KEY` avec une vraie clé
- [ ] Vérifier `LEADS_TO` avec le bon email
- [ ] Mettre à jour `NEXT_PUBLIC_SITE_URL` avec le domaine de production
- [ ] Tester le formulaire de devis complet
- [ ] Vérifier tous les liens de navigation
- [ ] Audit Lighthouse (objectif : ≥95 sur tous les critères)
- [ ] Tester sur mobile
- [ ] Vérifier le sitemap : `https://votredomaine.fr/sitemap.xml`
- [ ] Vérifier robots.txt : `https://votredomaine.fr/robots.txt`

## Support

Pour toute question : joaquim@mixao.fr
