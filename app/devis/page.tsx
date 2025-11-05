import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { DevisForm } from '@/components/forms/DevisForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Demander un Devis Gratuit',
  description:
    'Demandez votre devis de nettoyage professionnel gratuit et personnalisé. Réponse sous 24h.',
};

export default function DevisPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section bg-gray-50 dark:bg-gray-900">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h1 className="mb-6">Demandez Votre Devis Gratuit</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Réponse personnalisée sous 24 heures. Aucun engagement.
              </p>
            </div>
            <DevisForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
