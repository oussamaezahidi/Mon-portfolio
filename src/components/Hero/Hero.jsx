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
            <h2 className="hero-subtitle">Junior Full Stack Developer</h2>
            <p className="hero-description">
              Diplômé en Développement Digital, option Full-Stack, je crée des applications web et mobiles avec Laravel, React et Flutter.
              Je recherche une première opportunité professionnelle pour contribuer à des projets et continuer à développer mon expertise.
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
