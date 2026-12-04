import React from 'react';
import './Hero.css';
import profileImg from '../../assets/images/photoProfil.jpeg';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-welcome">Bienvenue sur mon portfolio</span>
            <h1 className="hero-title">
              Bonjour, je suis <span className="highlight">Oussama Ezahidi</span>
            </h1>
            <h2 className="hero-subtitle">Développeur Full Stack Junior</h2>
            <p className="hero-description">
              Diplômé Technicien Spécialisé en Développement Digital et étudiant en Licence Génie Logiciel à l’ESTEM.
              Je conçois des applications web et mobiles avec Laravel, React, PHP, Java, JavaScript, Flutter et MySQL, et développe des API REST sécurisées par JWT avec gestion des rôles.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                Voir mes projets 🚀
              </a>
              <a href="#contact" className="btn btn-secondary">
                Me contacter ✉️
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-glow-container">
              <div className="image-glow"></div>
              <img 
                src={profileImg} 
                alt="Oussama Ezahidi" 
                className="profile-img-styled" 
              />
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <span>Défiler</span>
          <div className="mouse">
            <div className="wheel"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
