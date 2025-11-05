import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <h3 className="text-xl font-heading font-semibold mb-4 text-white">
              {siteConfig.name}
            </h3>
            <p className="text-gray-300 text-sm">
              Entreprise de nettoyage professionnel en Île-de-France. Solutions sur-mesure pour
              vos bureaux, copropriétés et commerces.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/nettoyage-bureaux" className="text-gray-300 hover:text-white">
                  Nettoyage bureaux
                </Link>
              </li>
              <li>
                <Link
                  href="/services/nettoyage-copropriete"
                  className="text-gray-300 hover:text-white"
                >
                  Nettoyage copropriété
                </Link>
              </li>
              <li>
                <Link
                  href="/services/nettoyage-commerce"
                  className="text-gray-300 hover:text-white"
                >
                  Nettoyage commerce
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Liens utiles</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/zones" className="text-gray-300 hover:text-white">
                  Zones d&apos;intervention
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="text-gray-300 hover:text-white">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/rgpd" className="text-gray-300 hover:text-white">
                  RGPD
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-white">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.postalCode} {siteConfig.address.city}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
