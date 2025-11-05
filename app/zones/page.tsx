import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Zones d\'Intervention en Île-de-France',
  description:
    'Mixao intervient dans toute l\'Île-de-France pour vos besoins de nettoyage professionnel : Paris, Versailles, Yvelines, Hauts-de-Seine.',
};

const zones = [
  {
    department: 'Yvelines (78)',
    cities: [
      'Versailles',
      'Buc',
      'Le Chesnay',
      'Vélizy-Villacoublay',
      'Jouy-en-Josas',
      'Les Loges-en-Josas',
      'Viroflay',
      'Chaville',
    ],
  },
  {
    department: 'Hauts-de-Seine (92)',
    cities: [
      'Saint-Cloud',
      'Sèvres',
      'Meudon',
      'Issy-les-Moulineaux',
      'Boulogne-Billancourt',
      'Clamart',
      'Vanves',
    ],
  },
  {
    department: 'Paris (75)',
    cities: [
      'Paris 15e',
      'Paris 16e',
      'Paris 7e',
      'Paris 8e',
      'Paris 17e',
    ],
  },
  {
    department: 'Essonne (91)',
    cities: [
      'Palaiseau',
      'Orsay',
      'Les Ulis',
      'Gif-sur-Yvette',
    ],
  },
];

export default function ZonesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section bg-gray-50 dark:bg-gray-900">
          <div className="container-custom max-w-5xl">
            <h1 className="text-center mb-6">Nos Zones d&apos;Intervention en Île-de-France</h1>
            <p className="text-center text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto mb-12">
              Mixao intervient dans toute l&apos;Île-de-France pour assurer le nettoyage
              professionnel de vos bureaux, copropriétés et commerces. Proximité et réactivité
              garanties.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {zones.map((zone, index) => (
                <div key={index} className="surface rounded-lg shadow-sm p-6">
                  <h2 className="text-2xl mb-4 text-brand-900 dark:text-white">{zone.department}</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {zone.cities.map((city, cityIndex) => (
                      <li key={cityIndex} className="flex items-center text-gray-700 dark:text-gray-300">
                        <svg
                          className="w-4 h-4 text-accent-500 mr-2 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        {city}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-brand-900 text-white rounded-lg p-8 text-center">
              <h2 className="text-white mb-4">Votre ville ne figure pas dans la liste ?</h2>
              <p className="text-gray-100 mb-6 max-w-2xl mx-auto">
                Nous étudions toutes les demandes en Île-de-France. Contactez-nous pour vérifier
                si nous pouvons intervenir dans votre secteur.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/devis" className="btn btn-primary">
                  Demander un devis
                </Link>
                <Link href="/contact" className="btn border-2 border-white/20 bg-white/10 backdrop-blur text-white hover:bg-white/20 hover:border-white/40 transition-all duration-300">
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-custom max-w-4xl">
            <h2 className="text-center mb-8">Services disponibles dans toutes nos zones</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <h3 className="text-xl mb-2">Nettoyage Bureaux</h3>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                </div>
                <h3 className="text-xl mb-2">Nettoyage Copropriétés</h3>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl mb-2">Nettoyage Commerces</h3>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
