import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { generateOrganizationSchema, generateLocalBusinessSchema } from '@/lib/schema';
import Link from 'next/link';
import styles from './Home.module.css';
import { siteConfig } from '@/config/site';

export default function HomePage() {
  const organizationSchema = generateOrganizationSchema();
  const localBusinessSchema = generateLocalBusinessSchema();

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={localBusinessSchema} />
      <Header />
      <main>
        <HeroSection />
        <ProofSection />
        <ServicesSection />
        <ZonesSection />
        <DifferentiatorsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

function HeroSection() {
  return (
    <section className={`${styles.heroWrap} section text-white`}>
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <div className={`${styles.chip} inline-block mb-4`}>Propreté professionnelle B2B</div>
          <h1 className="text-white mb-6">
            Nettoyage professionnel en Île-de-France
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Des équipes en CDI, formées et suivies, pour des locaux impeccables et sains au
            quotidien.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/devis" className="btn btn-primary shadow-lg shadow-accent-500/30">
              Demander un devis gratuit
            </Link>
            <a href={`tel:${siteConfig.phone}`} className="btn bg-white text-brand-900 hover:bg-gray-100">
              Appeler maintenant
            </a>
          </div>

          <div className={`${styles.kpis} mt-12 text-center`}> 
            <div>
              <p className="text-4xl font-bold text-white">95%</p>
              <p className="text-gray-100/90">Taux de fidélisation</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">+200</p>
              <p className="text-gray-100/90">Clients actifs</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">100%</p>
              <p className="text-gray-100/90">Agents en CDI</p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.heroInner} />
    </section>
  );
}

function ProofSection() {
  const testimonials = [
    {
      id: '1',
      name: 'Marie Dupont',
      company: 'Syndic Habitat Plus',
      role: 'Gestionnaire',
      content:
        'Service irréprochable depuis 3 ans. Les agents sont professionnels et à l\'écoute.',
      rating: 5,
    },
    {
      id: '2',
      name: 'Jean Martin',
      company: 'Bureaux Centre Affaires',
      role: 'Directeur',
      content:
        'Qualité constante et réactivité remarquable. Un vrai partenaire de confiance.',
      rating: 5,
    },
  ];

  return (
    <section className="section bg-gray-50 dark:bg-gray-900">
      <div className="container-custom">
        <h2 className="text-center mb-12">Ils nous font confiance</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={`surface p-6 rounded-xl shadow-sm ${styles.card}`}>
              <div className="flex items-center mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4">&ldquo;{testimonial.content}&rdquo;</p>
              <div>
                <p className="font-semibold text-brand-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">
                  {testimonial.role} - {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-8">
            <div>
              <p className="text-4xl font-bold text-brand-900">95%</p>
              <p className="text-gray-600">Taux de fidélisation</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-brand-900">+200</p>
              <p className="text-gray-600">Clients actifs</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-brand-900">100%</p>
              <p className="text-gray-600">Agents en CDI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      slug: 'nettoyage-bureaux',
      title: 'Nettoyage de Bureaux',
      description:
        'Entretien quotidien, hebdomadaire ou ponctuel de vos espaces professionnels. Désinfection, vitrerie, sols.',
    },
    {
      slug: 'nettoyage-copropriete',
      title: 'Nettoyage de Copropriété',
      description:
        'Entretien des parties communes : halls, escaliers, ascenseurs, locaux poubelles.',
    },
    {
      slug: 'nettoyage-commerce',
      title: 'Nettoyage de Commerce',
      description:
        'Solutions adaptées pour boutiques, restaurants, centres commerciaux. Interventions hors horaires d\'ouverture.',
    },
  ];

  return (
    <section className="section">
      <div className="container-custom">
        <h2 className="text-center mb-4">Nos Services</h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Des solutions de nettoyage professionnel adaptées à chaque type d&apos;environnement
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.slug}
              className={`surface rounded-xl p-6 hover:shadow-lg transition-shadow ${styles.card}`}
            >
              <h3 className="mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{service.description}</p>
              <Link
                href={`/services/${service.slug}`}
                className="text-brand-900 dark:text-brand-300 font-medium hover:text-brand-300"
              >
                En savoir plus →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ZonesSection() {
  const zones = [
    'Paris',
    'Versailles',
    'Buc',
    'Le Chesnay',
    'Vélizy-Villacoublay',
    'Saint-Cloud',
    'Sèvres',
    'Meudon',
  ];

  return (
    <section className="section bg-gray-50 dark:bg-gray-900">
      <div className="container-custom">
        <h2 className="text-center mb-4">Zones d&apos;Intervention</h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
          Nous intervenons partout en Île-de-France
        </p>
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {zones.map((zone) => (
            <span
              key={zone}
              className={`bg-white/80 px-4 py-2 rounded-full text-gray-700 border border-gray-200 ${styles.chip}`}
            >
              {zone}
            </span>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/zones" className="text-brand-900 font-medium hover:text-brand-300">
            Voir toutes les zones →
          </Link>
        </div>
      </div>
    </section>
  );
}

function DifferentiatorsSection() {
  const differentiators = [
    {
      title: 'Agents en CDI',
      description:
        'Tous nos agents de propreté sont en contrat à durée indéterminée, formés et fidélisés.',
    },
    {
      title: 'Contrôle Qualité',
      description:
        'Audits réguliers et grilles d\'évaluation pour garantir un service constant.',
    },
    {
      title: 'Éco-Responsable',
      description:
        'Produits Ecolabel, techniques éco-responsables, réduction des déchets.',
    },
    {
      title: 'Réactivité',
      description:
        'Interventions d\'urgence, remplacement immédiat en cas d\'absence.',
    },
  ];

  return (
    <section className="section">
      <div className="container-custom">
        <h2 className="text-center mb-12">Pourquoi choisir Mixao ?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((item, index) => (
            <div key={index} className="text-center">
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
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="section bg-brand-900 text-white">
      <div className="container-custom text-center">
        <h2 className="text-white mb-6">Prêt à améliorer la propreté de vos locaux ?</h2>
        <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
          Demandez votre devis personnalisé en 2 minutes. Réponse sous 24h.
        </p>
        <Link href="/devis" className="btn btn-primary">
          Obtenir un devis gratuit
        </Link>
      </div>
    </section>
  );
}
