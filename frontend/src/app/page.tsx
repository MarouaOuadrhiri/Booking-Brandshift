import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content animate-up">
            <div className="hero-badge">✨ Nouveauté: Des services sur mesure</div>
            <h1 className="hero-title">Transformez votre vision en réalité digitale</h1>
            <p className="hero-desc">
              Nous créons des expériences numériques exceptionnelles. Des designs époustouflants, 
              des performances inégalées et une touche de magie pour votre marque.
            </p>
            <div className="hero-actions">
              <Link href="/reservation" className="btn-primary">
                Démarrer un projet
              </Link>
              <Link href="#services" className="btn-outline">
                Découvrir nos services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* A Propos Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title animate-up">À Propos de Nous</h2>
          <p className="section-subtitle animate-up delay-1">
            Une équipe passionnée par l'innovation et le design d'excellence. 
            Nous combinons créativité et expertise technique pour propulser votre entreprise.
          </p>
          
          <div className="glass-card animate-up delay-2" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Notre Mission</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
              Chez BrandShift, nous croyons que chaque marque mérite une présence en ligne qui 
              reflète sa véritable valeur. Depuis notre création, nous avons accompagné 
              des dizaines d'entreprises dans leur transformation digitale avec une approche 
              résolument moderne et axée sur les résultats.
            </p>
          </div>
        </div>
      </section>

      {/* Pourquoi Nous Choisir */}
      <section id="why-us" className="section" style={{ background: 'var(--primary-light)' }}>
        <div className="container">
          <h2 className="section-title animate-up">Pourquoi Nous Choisir</h2>
          <p className="section-subtitle animate-up delay-1">
            L'excellence n'est pas une option, c'est notre standard. Voici ce qui nous différencie.
          </p>

          <div className="features-container">
            <div className="features-content animate-up delay-2">
              <div className="feature-item">
                <div className="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <div>
                  <h4 className="feature-title">Design Premium</h4>
                  <p className="feature-desc">Des interfaces modernes, épurées et pensées pour l'utilisateur avec des animations fluides.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                </div>
                <div>
                  <h4 className="feature-title">Performances Inégalées</h4>
                  <p className="feature-desc">Des technologies de pointe comme Next.js pour garantir une vitesse de chargement optimale.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
                </div>
                <div>
                  <h4 className="feature-title">Support Dédié</h4>
                  <p className="feature-desc">Une équipe toujours à votre écoute pour vous accompagner avant, pendant et après votre projet.</p>
                </div>
              </div>
            </div>
            <div className="features-image glass-card animate-up delay-3" style={{ padding: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(206, 38, 38, 0.1), var(--bg-card))' }}>
               <div style={{ fontSize: '5rem' }}>🚀</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section">
        <div className="container">
          <h2 className="section-title animate-up">Nos Services</h2>
          <p className="section-subtitle animate-up delay-1">
            Découvrez nos solutions conçues pour répondre à tous vos besoins digitaux.
          </p>

          <div className="services-grid">
            <div className="glass-card animate-up delay-1">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
              </div>
              <h3 className="service-title">Création de Site Web</h3>
              <p className="service-desc">
                Sites vitrines, e-commerce ou applications web complexes. Nous développons des solutions sur mesure et performantes.
              </p>
            </div>

            <div className="glass-card animate-up delay-2">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"></path><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"></path><path d="M12 2v2"></path><path d="M12 22v-2"></path><path d="m17 20.66-1-1.73"></path><path d="M11 10.27 7 3.34"></path><path d="m20.66 17-1.73-1"></path><path d="m3.34 7 1.73 1"></path><path d="M14 12h8"></path><path d="M2 12h2"></path><path d="m20.66 7-1.73 1"></path><path d="m3.34 17 1.73-1"></path><path d="m17 3.34-1 1.73"></path><path d="m11 13.73-4 6.93"></path></svg>
              </div>
              <h3 className="service-title">Design UI/UX</h3>
              <p className="service-desc">
                Des interfaces utilisateur intuitives et esthétiques qui garantissent la meilleure expérience possible à vos visiteurs.
              </p>
            </div>

            <div className="glass-card animate-up delay-3">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3 className="service-title">Identité Visuelle & Branding</h3>
              <p className="service-desc">
                Logos, charte graphique et branding complet pour démarquer votre entreprise et marquer les esprits de vos clients.
              </p>
            </div>

            <div className="glass-card animate-up delay-3">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3 className="service-title">Marketing digital</h3>
              <p className="service-desc">
                Nous transformons chaque centime investi en opportunité de croissance. Nos experts Ads déploient des stratégies d'acquisition agressives et basées sur la data pour générer des leads qualifiés et des ventes en continu. 
              </p>
            </div>

            <div className="glass-card animate-up delay-3">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3 className="service-title">Optimisation SEO</h3>
              <p className="service-desc">
                Être visible est une nécessité. Nous optimisons chaque aspect technique et sémantique de votre site pour vous placer en tête des résultats de recherche sur les mots-clés qui comptent.
              </p>
            </div>

            <div className="glass-card animate-up delay-3">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3 className="service-title">Production et création de contenu</h3>
              <p className="service-desc">
               Le contenu est roi. Nous créons des assets visuels et textuels percutants qui racontent votre histoire et engagent votre audience sur tous les canaux.
              </p>
            </div>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }} className="animate-up delay-3">
             <Link href="/reservation" className="btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                Réserver un Service Maintenant
             </Link>
          </div>
        </div>
      </section>
    </>
  );
}
