import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';
import CV from '../../assets/pdf/CV_2025-12-26_Oussama_Ezahidi (1).pdf';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <span className="logo-text">Oussama Ezahidi</span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="nav-desktop">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.path} className="nav-item">
                  {item.path.startsWith('/#') ? (
                    <a href={item.path} className="nav-link">
                      {item.label}
                    </a>
                  ) : (
                    <NavLink 
                      to={item.path} 
                      className={({ isActive }) => 
                        `nav-link ${isActive ? 'active' : ''}`
                      }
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
              className="nav-link"
              style={{ marginLeft: '20px', fontWeight: 'bold', cursor: 'pointer' }}
            >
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
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <NavLink 
                      to={item.path} 
                      className={({ isActive }) => 
                        `nav-link-mobile ${isActive ? 'active' : ''}`
                      }
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
              <li className="nav-item-mobile">
                <a 
                  href={CV} 
                  download="CV_Oussama_Ezahidi.pdf"
                  className="nav-link-mobile"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Télécharger CV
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