import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { generateServiceSchema } from '@/lib/schema';
import { siteConfig } from '@/config/site';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

const servicesData = {
  'nettoyage-bureaux': {
    title: 'Nettoyage de Bureaux Professionnel en Île-de-France',
    description:
      'Service de nettoyage professionnel pour bureaux et espaces de travail en Île-de-France. Équipes qualifiées, interventions quotidiennes, hebdomadaires ou ponctuelles.',
    content: {
      intro:
        'Le nettoyage de bureaux nécessite rigueur et discrétion. Nos équipes interviennent selon vos horaires pour garantir un environnement de travail sain et agréable.',
      services: [
        'Nettoyage et désinfection des postes de travail',
        'Entretien des sanitaires et espaces communs',
        'Vitrerie intérieure et extérieure',
        'Aspiration et lavage des sols',
        'Dépoussiérage des surfaces',
        'Gestion des déchets et tri sélectif',
      ],
      advantages: [
        'Interventions planifiées selon vos horaires',
        'Agents formés aux protocoles d\'hygiène',
        'Produits professionnels certifiés Ecolabel',
        'Contrôle qualité régulier',
      ],
    },
    faq: [
      {
        question: 'À quelle fréquence intervenez-vous ?',
        answer:
          'Nous adaptons la fréquence à vos besoins : quotidien, hebdomadaire, mensuel ou ponctuel.',
      },
      {
        question: 'Fournissez-vous le matériel ?',
        answer:
          'Oui, nous apportons tout le matériel et les produits nécessaires.',
      },
    ],
  },
  'nettoyage-copropriete': {
    title: 'Nettoyage de Copropriété en Île-de-France',
    description:
      'Entretien professionnel des parties communes de copropriétés : halls, escaliers, ascenseurs. Service régulier et de qualité.',
    content: {
      intro:
        'L\'entretien des parties communes d\'une copropriété contribue au bien-être des résidents et à la valorisation du patrimoine.',
      services: [
        'Nettoyage des halls d\'entrée',
        'Entretien des escaliers et paliers',
        'Nettoyage des ascenseurs',
        'Locaux poubelles et vide-ordures',
        'Vitrerie des parties communes',
        'Lavage des sols et surfaces',
      ],
      advantages: [
        'Planning fixe et régulier',
        'Agents dédiés à votre copropriété',
        'Respect des consignes du syndic',
        'Rapport d\'intervention disponible',
      ],
    },
    faq: [
      {
        question: 'Travaillez-vous avec les syndics ?',
        answer:
          'Oui, nous collaborons régulièrement avec les syndics et gestionnaires de copropriétés.',
      },
      {
        question: 'Que se passe-t-il en cas d\'absence d\'un agent ?',
        answer:
          'Nous assurons un remplacement immédiat pour maintenir la continuité du service.',
      },
    ],
  },
  'nettoyage-commerce': {
    title: 'Nettoyage de Commerce et Boutique en Île-de-France',
    description:
      'Service de nettoyage professionnel pour commerces, boutiques et restaurants. Interventions adaptées à vos horaires d\'ouverture.',
    content: {
      intro:
        'Un commerce propre et accueillant est essentiel pour votre image et la satisfaction de vos clients. Nous intervenons hors horaires d\'ouverture.',
      services: [
        'Nettoyage des surfaces de vente',
        'Entretien des vitrines',
        'Sanitaires clients',
        'Zones de stockage',
        'Sols et allées de circulation',
        'Désinfection des points de contact',
      ],
      advantages: [
        'Interventions hors horaires d\'ouverture',
        'Respect de votre activité',
        'Réactivité en cas d\'urgence',
        'Solutions adaptées aux commerces alimentaires',
      ],
    },
    faq: [
      {
        question: 'Intervenez-vous le soir ou le week-end ?',
        answer:
          'Oui, nous adaptons nos interventions à vos horaires pour ne pas perturber votre activité.',
      },
      {
        question: 'Pouvez-vous intervenir en urgence ?',
        answer:
          'Nous proposons des interventions d\'urgence pour répondre à vos besoins imprévus.',
      },
    ],
  },
};

type ServiceSlug = keyof typeof servicesData;

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = servicesData[params.slug as ServiceSlug];
  if (!service) {
    return {};
  }

  return {
    title: service.title,
    description: service.description,
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = servicesData[params.slug as ServiceSlug];

  if (!service) {
    notFound();
  }

  const serviceSchema = generateServiceSchema({
    name: service.title,
    description: service.description,
    url: `${siteConfig.url}/services/${params.slug}`,
  });

  return (
    <>
      <JsonLd data={serviceSchema} />
      <Header />
      <main>
        <section className="section bg-gray-50 dark:bg-gray-900">
          <div className="container-custom max-w-4xl">
            <Link
              href="/services"
              className="inline-flex items-center text-brand-900 mb-6 hover:text-brand-300"
            >
              ← Retour aux services
            </Link>
            <h1 className="mb-6">{service.title}</h1>
            <p className="text-xl text-gray-600 mb-8">{service.content.intro}</p>

            <div className="surface rounded-lg p-8 shadow-sm mb-8">
              <h2 className="mb-6">Nos prestations</h2>
              <ul className="grid md:grid-cols-2 gap-4">
                {service.content.services.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-accent-500 mt-1 mr-3 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface rounded-lg p-8 shadow-sm mb-8">
              <h2 className="mb-6">Nos avantages</h2>
              <ul className="space-y-3">
                {service.content.advantages.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-brand-900 mt-1 mr-3 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface rounded-lg p-8 shadow-sm mb-8">
              <h2 className="mb-6">Questions fréquentes</h2>
              <div className="space-y-6">
                {service.faq.map((item, index) => (
                  <div key={index}>
                    <h3 className="text-lg font-semibold text-brand-900 mb-2">
                      {item.question}
                    </h3>
                    <p className="text-gray-700">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-brand-900 text-white rounded-lg p-8 text-center">
              <h2 className="text-white mb-4">Demandez votre devis personnalisé</h2>
              <p className="text-gray-100 mb-6">
                Obtenez une estimation gratuite adaptée à vos besoins spécifiques
              </p>
              <Link href="/devis" className="btn btn-primary">
                Demander un devis
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
