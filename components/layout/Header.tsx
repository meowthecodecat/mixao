import Link from 'next/link';
import { navigationLinks, siteConfig } from '@/config/site';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-800/50 shadow-lg shadow-black/20">
      <nav className="w-full pl-2 pr-4 md:pl-3 md:pr-6">
  <div className="flex items-center justify-between py-2 md:py-3">
          <Link href="/" className="flex items-center group" aria-label={siteConfig.logo?.alt || siteConfig.name}>
            <img
              src={siteConfig.logo?.src || '/logo.svg'}
              alt={siteConfig.logo?.alt || siteConfig.name}
              className="block rounded-md shadow-sm shadow-black/20 select-none max-h-8 md:max-h-10 h-auto w-auto object-contain"
              draggable={false}
            />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-accent-500 font-medium transition-all duration-200 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg border border-gray-700 bg-gray-800/50 text-gray-200 hover:bg-gray-700/50 hover:border-accent-500/50 transition-all duration-200"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden md:inline-flex items-center px-4 py-2 rounded-lg border border-gray-700 bg-gray-800/50 text-gray-200 hover:bg-gray-700/50 hover:border-accent-500/50 transition-all duration-200"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {siteConfig.email}
            </a>
            <Link href="/devis" className="btn btn-primary shadow-lg shadow-accent-500/30 hover:shadow-accent-500/50 hover:scale-105 transition-all duration-200">
              Devis gratuit
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
