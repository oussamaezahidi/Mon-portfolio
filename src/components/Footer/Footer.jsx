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
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
        );
      case 'linkedin':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
        );
      case 'email':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
        );
      case 'twitter':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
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
              <span className="logo-text">Oussama Ezahidi</span>
            </div>
            <p className="footer-description">
              Développeur passionné par la création d'applications web modernes 
              et performantes avec  les dernières technologies.
            </p>
          </div>

          {/* Section Liens Rapides */}
          <div className="footer-section">
            <h3 className="footer-title">Navigation</h3>
            <ul className="footer-links">
              <li><a href="/">Accueil</a></li>
              <li><a href="/#about">À propos</a></li>
              <li><a href="/#projects">Projets</a></li>
              <li><a href="/#skills">Compétences</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>

          {/* Section Technologies */}
          <div className="footer-section">
            <h3 className="footer-title">Technologies</h3>
            <div className="tech-tags-footer">
              <span className="tech-tag">React</span>
              <span className="tech-tag">JavaScript</span>
              <span className="tech-tag">PHP</span>
              <span className="tech-tag">MySQL</span>
              <span className="tech-tag">Python</span>
              <span className="tech-tag">REST API</span>
              <span className="tech-tag">C++</span>
              <span className="tech-tag">CSS3</span>
              <span className="tech-tag">HTML5</span>
              <span className="tech-tag">Git</span>
              <span className="tech-tag">Docker</span>
              <span className="tech-tag">VS Code</span>
            </div>
          </div>

          {/* Section Contact */}
          <div className="footer-section">
            <h3 className="footer-title">Contact</h3>
            <div className="contact-info">
              <p style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                oussamaezahidi@gmail.com
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.44-5.15-3.75-6.59-6.59l1.97-1.57c.27-.27.36-.66.25-1.01-.37-1.11-.56-2.3-.56-3.53 0-.55-.45-1-1-1H4.39c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-4.95c0-.55-.45-1-1-1z"/></svg>
                06 8958 93 87
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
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
            className="back-to-top"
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