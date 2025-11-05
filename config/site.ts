export const siteConfig = {
  name: 'Mixao',
  logo: {
    src: '/logo_mixao.png',
    alt: 'Mixao',
  },
  title: 'Mixao - Entreprise de Nettoyage Professionnel en Île-de-France',
  description:
    'Société de propreté professionnelle pour bureaux, copropriétés et commerces en Île-de-France. Solutions de nettoyage sur-mesure avec agents en CDI.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://mixao.fr',
  phone: '+33786144496',
  phoneDisplay: '07 86 14 44 96',
  email: 'joaquim@mixao.fr',
  address: {
    street: '54 rue Senouque',
    city: 'Buc',
    region: 'Île-de-France',
    postalCode: '78530',
    country: 'France',
  },
  openingHours: 'Mo-Fr 08:00-18:00',
  social: {
    linkedin: '',
    facebook: '',
  },
};

export const navigationLinks = [
  { name: 'Accueil', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Zones d\'intervention', href: '/zones' },
  { name: 'Devis', href: '/devis' },
  { name: 'Contact', href: '/contact' },
];
