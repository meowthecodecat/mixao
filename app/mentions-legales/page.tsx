import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mentions Légales',
  description: 'Mentions légales de Mixao, entreprise de nettoyage professionnel.',
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section bg-gray-50 dark:bg-gray-900">
          <div className="container-custom max-w-4xl">
            <h1 className="mb-8">Mentions Légales</h1>

            <div className="surface rounded-lg shadow-sm p-8 space-y-6">
              <div>
                <h2 className="text-xl mb-3">Éditeur du site</h2>
                <p className="text-gray-700">
                  <strong>{siteConfig.name}</strong>
                  <br />
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.postalCode} {siteConfig.address.city}
                  <br />
                  Email : {siteConfig.email}
                  <br />
                  Téléphone : {siteConfig.phoneDisplay}
                </p>
              </div>

              <div>
                <h2 className="text-xl mb-3">Hébergement</h2>
                <p className="text-gray-700">
                  Ce site est hébergé par Vercel Inc.
                  <br />
                  340 S Lemon Ave #4133
                  <br />
                  Walnut, CA 91789
                  <br />
                  États-Unis
                </p>
              </div>

              <div>
                <h2 className="text-xl mb-3">Propriété intellectuelle</h2>
                <p className="text-gray-700">
                  L&apos;ensemble du contenu de ce site (textes, images, logos) est la propriété
                  exclusive de {siteConfig.name} et est protégé par les lois françaises et
                  internationales relatives à la propriété intellectuelle.
                </p>
              </div>

              <div>
                <h2 className="text-xl mb-3">Données personnelles</h2>
                <p className="text-gray-700">
                  Pour toute information sur la collecte et le traitement de vos données
                  personnelles, consultez notre{' '}
                  <a href="/rgpd" className="text-brand-900 underline">
                    politique de confidentialité
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
