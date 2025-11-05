import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Politique de Confidentialité RGPD',
  description: 'Politique de protection des données personnelles de Mixao.',
  robots: { index: false, follow: true },
};

export default function RGPDPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section bg-gray-50 dark:bg-gray-900">
          <div className="container-custom max-w-4xl">
            <h1 className="mb-8">Politique de Confidentialité</h1>

            <div className="surface rounded-lg shadow-sm p-8 space-y-6">
              <div>
                <h2 className="text-xl mb-3">Responsable du traitement</h2>
                <p className="text-gray-700">
                  {siteConfig.name}
                  <br />
                  {siteConfig.address.street}, {siteConfig.address.postalCode}{' '}
                  {siteConfig.address.city}
                  <br />
                  Email : {siteConfig.email}
                </p>
              </div>

              <div>
                <h2 className="text-xl mb-3">Données collectées</h2>
                <p className="text-gray-700 mb-3">
                  Nous collectons les données suivantes lors de l&apos;utilisation de nos
                  formulaires :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Numéro de téléphone</li>
                  <li>Adresse postale</li>
                  <li>Informations relatives à votre demande de devis</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl mb-3">Finalité du traitement</h2>
                <p className="text-gray-700">
                  Les données collectées sont utilisées exclusivement pour :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Répondre à vos demandes de devis</li>
                  <li>Vous contacter dans le cadre de nos prestations</li>
                  <li>Gérer la relation client</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl mb-3">Base légale</h2>
                <p className="text-gray-700">
                  Le traitement de vos données repose sur votre consentement, donné lors de la
                  soumission du formulaire, et sur l&apos;exécution de mesures précontractuelles.
                </p>
              </div>

              <div>
                <h2 className="text-xl mb-3">Durée de conservation</h2>
                <p className="text-gray-700">
                  Vos données sont conservées pendant une durée de 3 ans à compter de votre
                  dernière interaction avec nos services, sauf obligation légale de conservation
                  plus longue.
                </p>
              </div>

              <div>
                <h2 className="text-xl mb-3">Destinataires des données</h2>
                <p className="text-gray-700">
                  Vos données sont destinées exclusivement aux équipes de {siteConfig.name} et ne
                  sont jamais vendues ou partagées avec des tiers à des fins commerciales.
                </p>
              </div>

              <div>
                <h2 className="text-xl mb-3">Vos droits</h2>
                <p className="text-gray-700 mb-3">
                  Conformément au RGPD, vous disposez des droits suivants :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Droit d&apos;accès à vos données</li>
                  <li>Droit de rectification</li>
                  <li>Droit à l&apos;effacement</li>
                  <li>Droit à la limitation du traitement</li>
                  <li>Droit à la portabilité</li>
                  <li>Droit d&apos;opposition</li>
                </ul>
                <p className="text-gray-700 mt-3">
                  Pour exercer ces droits, contactez-nous à l&apos;adresse :{' '}
                  <a href={`mailto:${siteConfig.email}`} className="text-brand-900 underline">
                    {siteConfig.email}
                  </a>
                </p>
              </div>

              <div>
                <h2 className="text-xl mb-3">Cookies et analytics</h2>
                <p className="text-gray-700">
                  Ce site utilise Plausible Analytics, une solution d&apos;analyse respectueuse de
                  la vie privée qui ne nécessite pas de consentement car elle ne collecte aucune
                  donnée personnelle et n&apos;utilise pas de cookies.
                </p>
                {process.env.NEXT_PUBLIC_GA_ID && (
                  <p className="text-gray-700 mt-2">
                    Si activé, Google Analytics peut être utilisé. Dans ce cas, un bandeau de
                    consentement vous sera présenté.
                  </p>
                )}
              </div>

              <div>
                <h2 className="text-xl mb-3">Réclamation</h2>
                <p className="text-gray-700">
                  Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une
                  réclamation auprès de la CNIL (Commission Nationale de l&apos;Informatique et
                  des Libertés) à l&apos;adresse :{' '}
                  <a
                    href="https://www.cnil.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-900 underline"
                  >
                    www.cnil.fr
                  </a>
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
