import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Header.css';
import CV from '../../assets/pdf/CV_Oussama_Ezahidi.pdf';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Accueil' },
    { path: '/#about', label: 'À propos' },
    { path: '/#projects', label: 'Projets' },
    { path: '/#skills', label: 'Compétences' },
    { path: '/#contact', label: 'Contact' },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Traiter le clic sur les ancres (comme /#about) depuis une autre page
  const handleNavClick = (path) => {
    setIsMenuOpen(false);
    if (path.startsWith('/#') && location.pathname === '/') {
      const id = path.replace('/#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo" onClick={() => handleNavClick('/')}>
            <span className="logo-text">Oussama Ezahidi<span className="logo-dot">.</span></span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="nav-desktop">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.path} className="nav-item">
                  {item.path.startsWith('/#') ? (
                    <a 
                      href={`${process.env.PUBLIC_URL}${item.path}`}
                      className="nav-link"
                      onClick={() => handleNavClick(item.path)}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <NavLink 
                      to={item.path} 
                      className={({ isActive }) => 
                        `nav-link ${isActive && location.hash === '' ? 'active' : ''}`
                      }
                      onClick={() => handleNavClick(item.path)}
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
            <a 
              href={CV} 
              download="CV_Oussama_Ezahidi.pdf" 
              className="btn btn-primary cv-btn-desktop"
            >
              CV 📄
            </a>
          </nav>

          {/* Bouton Menu Mobile */}
          <button 
            className="menu-toggle" 
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
          </button>

          {/* Navigation Mobile */}
          <nav className={`nav-mobile ${isMenuOpen ? 'open' : ''}`}>
            <ul className="nav-list-mobile">
              {navItems.map((item) => (
                <li key={item.path} className="nav-item-mobile">
                  {item.path.startsWith('/#') ? (
                    <a 
                      href={item.path} 
                      className="nav-link-mobile"
                      onClick={() => handleNavClick(item.path)}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <NavLink 
                      to={item.path} 
                      className={({ isActive }) => 
                        `nav-link-mobile ${isActive && location.hash === '' ? 'active' : ''}`
                      }
                      onClick={() => handleNavClick(item.path)}
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
              <li className="nav-item-mobile" style={{ marginTop: '20px' }}>
                <a 
                  href={CV} 
                  download="CV_Oussama_Ezahidi.pdf"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Télécharger CV 📄
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
