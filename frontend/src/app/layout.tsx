"use client";
import { usePathname } from 'next/navigation';
import Link from "next/link";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <html lang="fr">
      <body>
        <div className="bg-mesh"></div>
        
        {/* On n'affiche le header que si on n'est PAS sur une page admin */}
        {!isAdmin && (
          <header className="header">
            <div className="container nav-container">
              <Link href="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src="/logo.png" alt="BrandShift" style={{ height: '35px' }} />
                BrandShift<span style={{ color: 'var(--primary-light)' }}>.</span>
              </Link>
              <nav className="nav-links">
                <Link href="/#about" className="nav-link">À propos</Link>
                <Link href="/#services" className="nav-link">Nos services</Link>
                <Link href="/reservation" className="nav-link">Réserver</Link>
                <Link href="/login" className="btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Connexion</Link>
                <Link href="/register" className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>S'inscrire</Link>
              </nav>
            </div>
          </header>
        )}

        <main style={{ minHeight: '100vh', paddingTop: isAdmin ? '0' : '80px' }}>
          {children}
        </main>

        {/* On n'affiche le footer que si on n'est PAS sur une page admin */}
        {!isAdmin && (
          <footer className="footer">
            <div className="container">
              <div className="footer-content">
                <div className="footer-col">
                  <Link href="/" className="logo" style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src="/logo.png" alt="BrandShift" style={{ height: '30px' }} />
                    BrandShift<span style={{ color: 'var(--primary-light)' }}>.</span>
                  </Link>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                    L'agence créative spécialisée dans la stratégie de marque, la production audiovisuelle et la performance digitale.
                  </p>
                </div>
                <div className="footer-col">
                  <h4>Liens Rapides</h4>
                  <ul className="footer-links">
                    <li><Link href="/#about">À propos</Link></li>
                    <li><Link href="/#services">Nos services</Link></li>
                    <li><Link href="/reservation">Réservation</Link></li>
                  </ul>
                </div>
                <div className="footer-col">
                  <h4>Contact</h4>
                  <ul className="footer-links">
                    <li><a href="mailto:contact@brandshift.com">contact@brandshift.com</a></li>
                    <li><a href="tel:+212600659091">+212 6 00 65 90 91</a></li>
                    <li>Meknès, Maroc</li>
                  </ul>
                </div>
              </div>
              <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} BrandShift. Tous droits réservés.</p>
              </div>
            </div>
          </footer>
        )}
      </body>
    </html>
  );
}
