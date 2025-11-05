# Bonnes Pratiques et Maintenance - Mixao

## 🔐 Sécurité

### Variables d'Environnement
- **Ne jamais** committer `.env.local` ou `.env.production`
- Toujours utiliser `.env.example` comme template
- Stocker les secrets dans Vercel Environment Variables en production

### Protection Formulaires
- Honeypot activé sur tous les formulaires
- Rate limiting configuré (5 requêtes/heure par IP)
- Validation stricte côté serveur avec Zod
- Délai minimal de 2 secondes avant soumission

### Headers de Sécurité
Configurés dans `next.config.ts` :
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block

## ⚡ Performance

### Images
Utiliser toujours le composant `next/image` :
```tsx
import Image from 'next/image';

<Image
  src="/image.jpg"
  alt="Description"
  width={800}
  height={600}
  loading="lazy"
/>
```

### Fonts
Les fonts sont déjà optimisées avec `next/font` :
- Poppins pour les titres
- Inter pour le texte
- `display: swap` activé
- Sous-ensembles minimaux chargés

### Bundle Size
- Éviter les imports inutiles
- Utiliser le code splitting automatique de Next.js
- Lazy load les composants non critiques

## 🔍 SEO

### Métadonnées par Page
Toujours définir `metadata` dans chaque page :

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Titre de la Page',
  description: 'Description claire et concise (150-160 caractères)',
};
```

### Structure HTML
- **Un seul H1** par page
- Structure H2 > H3 logique
- Texte réel, pas de lorem ipsum
- Liens internes pertinents

### JSON-LD Schema
Pour chaque page importante :
```tsx
import { JsonLd } from '@/components/seo/JsonLd';
import { generateServiceSchema } from '@/lib/schema';

const schema = generateServiceSchema({
  name: 'Nom du service',
  description: 'Description',
  url: 'https://mixao.fr/url',
});

<JsonLd data={schema} />
```

## 📝 Contenu

### Ton et Style
- **Professionnel** mais accessible
- **Factuel** : éviter les superlatifs vides
- **Orienté bénéfice** client
- **B2B** : parler aux décideurs (gestionnaires, syndics, directeurs)

### SEO Local
Toujours mentionner :
- Noms de villes explicitement
- "Île-de-France" régulièrement
- Zones géographiques précises

### Mots-clés Principaux
- Nettoyage professionnel
- Entreprise de propreté
- Nettoyage bureaux
- Nettoyage copropriété
- Nettoyage commerce
- Île-de-France + noms de villes

## 🧪 Tests

### Avant Chaque Déploiement
```bash
# Tests unitaires
npm test

# Build de production
npm run build

# Lighthouse audit
npm start
# Puis audit dans Chrome DevTools
```

### Tests E2E Critiques
- Parcours formulaire devis complet
- Navigation entre pages
- Soumission formulaire contact
- Responsive mobile

## 📊 Analytics

### Plausible (Recommandé)
- Sans cookie, conforme RGPD
- Déjà intégré
- Aucun consentement requis

### Google Analytics (Optionnel)
Si besoin, ajouter dans `.env.local` :
```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Et créer un bandeau de consentement.

## 🔄 Maintenance Régulière

### Mensuel
- [ ] Vérifier les liens cassés
- [ ] Mettre à jour les dépendances (`npm outdated`)
- [ ] Vérifier les performances Lighthouse
- [ ] Backup base de données (si applicable)

### Trimestriel
- [ ] Audit SEO complet
- [ ] Analyse des conversions
- [ ] Mise à jour du contenu
- [ ] Revue de sécurité

### Annuel
- [ ] Migration Next.js (si nouvelle version majeure)
- [ ] Refonte graphique partielle si nécessaire
- [ ] Optimisation images

## 🐛 Résolution de Problèmes

### Le formulaire ne s'envoie pas
1. Vérifier `RESEND_API_KEY` dans `.env.local`
2. Vérifier les logs console (F12)
3. Tester avec `curl` l'API route :
```bash
curl -X POST http://localhost:3000/api/devis \
  -H "Content-Type: application/json" \
  -d '{"type":"bureaux","surface":"200",...}'
```

### Erreur de build
```bash
# Nettoyer le cache
rm -rf .next node_modules
npm install
npm run build
```

### Styles Tailwind ne s'appliquent pas
- Vérifier que le fichier est dans `content` de `tailwind.config.ts`
- Redémarrer le serveur de dev
- Vérifier la syntaxe des classes

## 📱 Responsive

### Points de Rupture Tailwind
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

### Tester sur
- iPhone SE (375px)
- iPhone 12/13 (390px)
- iPad (768px)
- Desktop (1920px)

## 🎯 Conversion

### CTAs Principaux
1. "Demander un devis" (accent-500)
2. "Appeler" (brand-900)

### Placement Stratégique
- Hero (page accueil)
- Après chaque section importante
- Footer
- Pages services

## 📦 Déploiement

### Vercel (Recommandé)
```bash
vercel --prod
```

### Docker
```bash
docker build -t mixao .
docker run -p 3000:3000 --env-file .env.production mixao
```

### Variables Requises Production
- `RESEND_API_KEY`
- `LEADS_TO`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`

## 🔔 Monitoring

### À Surveiller
- Uptime (UptimeRobot, Better Uptime)
- Performance (Vercel Analytics)
- Erreurs (Sentry optionnel)
- Conversions (Plausible)

## 📧 Emails

### Configuration Resend
1. Vérifier le domaine d'envoi
2. Configurer SPF/DKIM
3. Tester l'envoi en production
4. Surveiller les bounces

### Template Email
Modifier dans `app/api/devis/route.ts` si besoin de personnaliser le format.

## 🚀 Optimisations Futures

### Quick Wins
- [ ] Ajouter logo réel
- [ ] Photos réelles des équipes
- [ ] Témoignages vidéo
- [ ] Certifications (ISO, Ecolabel)

### Fonctionnalités Avancées
- [ ] Espace client
- [ ] Planning en ligne
- [ ] Devis instantané avec prix
- [ ] Chat en ligne
- [ ] Blog SEO

## 📚 Ressources

- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [Resend Documentation](https://resend.com/docs)
- [Plausible Analytics](https://plausible.io/docs)

## ✅ Checklist Quotidienne (En Production)

- [ ] Vérifier emails de leads reçus
- [ ] Répondre aux demandes de devis (objectif : <24h)
- [ ] Surveiller analytics pour anomalies
- [ ] Vérifier uptime du site

---

**En cas de problème urgent** : joaquim@mixao.fr
