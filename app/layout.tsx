
import React from 'react';
import Image from 'next/image';
import './style.css';
import Providers from './providers';
import AuthNavigation from './auth-navigation';

export const metadata = {
  title: { default: 'Sun Parlour Learning | Tutoring in Windsor–Essex', template: '%s | Sun Parlour Learning' },
  description: 'Sun Parlour Learning connects families with local, bilingual tutors across Windsor and Essex County. Find, book and learn with confidence.',
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <header>
            <a href="/" className="brand">
              <Image src="/sun-parlour-learning-logo.webp" alt="" width={88} height={74} className="brand-logo" priority />
              <span className="brand-text"><span>Sun Parlour Learning</span><small className="brand-tagline">Local tutoring · Tutorat bilingue</small></span>
            </a>

            <nav>
              <AuthNavigation />
            </nav>
          </header>

          {children}

          <footer>
            Sun Parlour Learning · Windsor & Essex County
          </footer>
        </Providers>
      </body>
    </html>
  );
}
