import React from 'react';
import './Hero.css';
import profileImg from '../../assets/images/photoProfil.jpeg';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Bonjour, je suis <span className="highlight">Oussama Ezahidi</span>
            </h1>
            <h2 className="hero-subtitle">Développeur web passionné</h2>
            <p className="hero-description">
             j’aime créer des applications modernes, fonctionnelles et bien structurées. 
             Curieux et motivé, je cherche constamment à améliorer mes compétences et à relever de nouveaux défis techniques.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                Voir mes projets
              </a>
              <a href="#contact" className="btn btn-secondary">
                Me contacter
              </a>
            </div>
          </div>
          <div className="hero-image">
            <img src={profileImg} alt="Oussama Ezahidi" style={{ width: '350px', height: '350px', objectFit: 'cover', borderRadius: '50%', border: '4px solid var(--primary-color, #3498db)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <span>Scroll</span>
          <div className="mouse">
            <div className="wheel"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;