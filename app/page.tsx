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
    <section className={`${styles.heroWrap} section text-white relative`}>
      <div className={styles.heroInner} />
      <div className="container-custom relative z-10">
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
            <Link href="/devis" prefetch aria-label="Demander un devis gratuit" className="btn btn-primary cursor-pointer shadow-lg shadow-accent-500/40 hover:shadow-accent-500/60 hover:scale-105 transition-all duration-300 relative z-20">
              <svg className="w-5 h-5 mr-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21c4.971 0 9-4.029 9-9s-4.029-9-9-9-9 4.029-9 9 4.029 9 9 9z" />
              </svg>
              Demander un devis gratuit
            </Link>
            <a href={`tel:${siteConfig.phone}`} className="btn border-2 border-white/20 bg-white/10 backdrop-blur text-white hover:bg-white/20 hover:border-white/40 transition-all duration-300 relative z-20">
              <svg className="w-5 h-5 mr-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {siteConfig.phoneDisplay}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.slug}
              className={`surface rounded-xl p-6 hover:shadow-lg transition-shadow ${styles.card}`}
            >
              <h3 className="mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{service.description}</p>
              {/* 'En savoir plus' link removed per request */}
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
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: 'Contrôle Qualité',
      description:
        'Audits réguliers et grilles d\'évaluation pour garantir un service constant.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Éco-Responsable',
      description:
        'Produits Ecolabel, techniques éco-responsables, réduction des déchets.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Réactivité',
      description:
        'Interventions d\'urgence, remplacement immédiat en cas d\'absence.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="section">
      <div className="container-custom">
        <h2 className="text-center mb-12">Pourquoi choisir Mixao ?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((item, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-400 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-accent-500/30">
                <div className="text-white">
                  {item.icon}
                </div>
              </div>
              <h3 className="text-xl mb-2">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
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
