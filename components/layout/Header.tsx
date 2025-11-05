import Link from 'next/link';
import { navigationLinks, siteConfig } from '@/config/site';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-heading font-semibold text-brand-900 dark:text-white">
              {siteConfig.name}
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 dark:text-gray-200 hover:text-brand-900 dark:hover:text-brand-300 font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="hidden sm:inline-flex btn btn-outline"
            >
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden md:inline-flex btn btn-outline"
            >
              {siteConfig.email}
            </a>
            <Link href="/devis" className="btn btn-primary shadow-md shadow-accent-500/30">
              Devis gratuit
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
