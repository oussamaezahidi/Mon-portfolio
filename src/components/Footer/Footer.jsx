import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/oussamaezahidi', icon: 'github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/oussama-ezahidi-485921338', icon: 'linkedin' },
    { name: 'Email', url: 'mailto:oussamaezahidi@gmail.com', icon: 'email' },
  ];

  const getIcon = (iconName) => {
    switch(iconName) {
      case 'github':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
        );
      case 'linkedin':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
        );
      case 'email':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        );
      default:
        return '🔗';
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          
          {/* Section Logo & Description */}
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-text">Oussama Ezahidi<span className="logo-dot">.</span></span>
            </div>
            <p className="footer-description">
              Développeur Full Stack Junior. Étudiant en Licence Génie Logiciel à l’ESTEM.
            </p>
          </div>

          {/* Section Liens Rapides */}
          <div className="footer-section">
            <h3 className="footer-title">Navigation</h3>
            <ul className="footer-links">
              <li><a href="/">Accueil</a></li>
              <li><a href={`${process.env.PUBLIC_URL}/#about`}>À propos</a></li>
              <li><a href={`${process.env.PUBLIC_URL}/#projects`}>Projets</a></li>
              <li><a href={`${process.env.PUBLIC_URL}/#skills`}>Compétences</a></li>
              <li><a href={`${process.env.PUBLIC_URL}/#contact`}>Contact</a></li>
            </ul>
          </div>

          {/* Section Technologies */}
          <div className="footer-section">
            <h3 className="footer-title">Technologies</h3>
            <div className="tech-tags-footer">
              <span className="tech-tag">React</span>
              <span className="tech-tag">Laravel</span>
              <span className="tech-tag">Flutter</span>
              <span className="tech-tag">PHP</span>
              <span className="tech-tag">MySQL</span>
              <span className="tech-tag">JavaScript</span>
              <span className="tech-tag">Java</span>
              <span className="tech-tag">MongoDB</span>
              <span className="tech-tag">Angular (notions)</span>
              <span className="tech-tag">C# (notions)</span>
              <span className="tech-tag">REST API</span>
              <span className="tech-tag">Git</span>
            </div>
          </div>

          {/* Section Contact */}
          <div className="footer-section">
            <h3 className="footer-title">Contact</h3>
            <div className="contact-info-footer">
              <p>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                oussamaezahidi@gmail.com
              </p>
              <p>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                +212 689 589 387
              </p>
              <p>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Casablanca, Maroc
              </p>
            </div>
          </div>

        </div>

        {/* Séparateur */}
        <div className="footer-divider"></div>

        {/* Section Bas de Footer */}
        <div className="footer-bottom">
          
          {/* Réseaux Sociaux */}
          <div className="social-links">
            {socialLinks.map((social) => (
              <a 
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label={social.name}
              >
                <span className="social-icon">{getIcon(social.icon)}</span>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="copyright">
            <p>© {currentYear} Oussama Ezahidi. Tous droits réservés.</p>
          </div>

          {/* Back to Top */}
          <button 
            className="back-to-top btn btn-primary"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Retour en haut"
          >
            ↑
          </button>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
