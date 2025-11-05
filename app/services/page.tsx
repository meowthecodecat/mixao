import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nos Services de Nettoyage Professionnel',
  description:
    'Découvrez nos services de nettoyage professionnel : bureaux, copropriétés, commerces. Solutions sur-mesure en Île-de-France.',
};

const services = [
  {
    slug: 'nettoyage-bureaux',
    title: 'Nettoyage de Bureaux',
    description:
      'Entretien quotidien, hebdomadaire ou ponctuel de vos espaces professionnels. Désinfection, vitrerie, sols, sanitaires.',
    features: [
      'Nettoyage des postes de travail',
      'Entretien des sanitaires',
      'Vitrerie intérieure et extérieure',
      'Sols et surfaces',
    ],
  },
  {
    slug: 'nettoyage-copropriete',
    title: 'Nettoyage de Copropriété',
    description:
      'Entretien des parties communes : halls, escaliers, ascenseurs, locaux poubelles. Planning personnalisé.',
    features: [
      'Halls et escaliers',
      'Ascenseurs',
      'Locaux poubelles',
      'Espaces verts communs',
    ],
  },
  {
    slug: 'nettoyage-commerce',
    title: 'Nettoyage de Commerce',
    description:
      'Solutions adaptées pour boutiques, restaurants, centres commerciaux. Interventions hors horaires d\'ouverture.',
    features: [
      'Surfaces de vente',
      'Vitrines',
      'Zones de stockage',
      'Sanitaires clients',
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section bg-gray-50 dark:bg-gray-900">
          <div className="container-custom">
            <h1 className="text-center mb-6">Nos Services de Nettoyage Professionnel</h1>
            <p className="text-center text-gray-600 text-lg max-w-3xl mx-auto mb-12">
              Des solutions de propreté adaptées à chaque type d&apos;environnement. Équipes
              qualifiées, matériel professionnel, produits éco-responsables.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service) => (
                <div
                  key={service.slug}
                  className="surface rounded-lg shadow-sm p-8 hover:shadow-md transition-shadow"
                >
                  <h2 className="text-2xl mb-4">{service.title}</h2>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-accent-500 mt-1 mr-2 flex-shrink-0"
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
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-brand-900 font-medium hover:text-brand-300"
                  >
                    En savoir plus →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-custom text-center">
            <h2 className="mb-6">Besoin d&apos;un devis personnalisé ?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Chaque espace a des besoins spécifiques. Obtenez un devis adapté à vos exigences.
            </p>
            <Link href="/devis" className="btn btn-primary">
              Demander un devis gratuit
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
