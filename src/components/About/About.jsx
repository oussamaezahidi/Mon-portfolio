import React from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaGraduationCap, FaBriefcase } from 'react-icons/fa';
import './About.css';
import CV from '../../assets/pdf/CV_Oussama_Ezahidi.docx';

const About = () => {
  const infoItems = [
    { 
      label: 'Localisation', 
      icon: <FaMapMarkerAlt style={{ marginRight: '8px', color: 'var(--secondary-color)', fontSize: '0.9rem' }} />, 
      value: 'Casablanca, Maroc' 
    },
    { 
      label: 'Email', 
      icon: <FaEnvelope style={{ marginRight: '8px', color: 'var(--secondary-color)', fontSize: '0.9rem' }} />, 
      value: 'oussamaezahidi@gmail.com', 
      isLink: true, 
      href: 'mailto:oussamaezahidi@gmail.com' 
    },
    { 
      label: 'Téléphone', 
      icon: <FaPhone style={{ marginRight: '8px', color: 'var(--secondary-color)', fontSize: '0.9rem' }} />, 
      value: '+212 6 89 58 93 87', 
      isLink: true, 
      href: 'tel:+212689589387' 
    },
    { 
      label: 'Formation', 
      icon: <FaGraduationCap style={{ marginRight: '8px', color: 'var(--secondary-color)', fontSize: '0.9rem' }} />, 
      value: 'Technicien Spécialisé (CMC)' 
    },
    { 
      label: 'Disponibilité', 
      icon: <FaBriefcase style={{ marginRight: '8px', color: 'var(--secondary-color)', fontSize: '0.9rem' }} />, 
      value: 'Disponible immédiatement' 
    }
  ];

  const education = [
    {
      year: '2024 - 2026',
      title: 'Technicien Spécialisé — Développement Digital (Full-Stack)',
      institution: 'CMC Casablanca-Settat (OFPPT)',
      description: 'Formation approfondie en technologies web (React, Laravel, JavaScript, PHP, MySQL) et mobile (Flutter). Conception, gestion de bases de données et architecture logicielle.'
    },
    {
      year: '2025 - 2026',
      title: 'Certificat Qualifiant en Entrepreneuriat',
      institution: 'CMC Casablanca-Settat',
      description: 'Acquisition de compétences en gestion de projets innovants, création d\'entreprise et développement de compétences entrepreneuriales.'
    },
    {
      year: '2022',
      title: 'Baccalauréat Sciences Physiques',
      institution: 'Lycée OMAR IBNO LKHATAB',
      description: 'Obtention du baccalauréat scientifique avec une base solide en mathématiques et en physique.'
    }
  ];

  const experiences = [
    {
      year: 'Mars - Avril 2026',
      title: 'Stagiaire Développeur Web',
      company: 'AFMA Group (Casablanca)',
      description: 'Participation au développement et à l\'amélioration d\'une application interne de l\'entreprise.',
      details: [
        'Collaboration étroite au sein d\'une équipe de développeurs en méthodologie Agile.',
        'Mise à jour et optimisation de fonctionnalités existantes.',
        'Découverte et prise en main de C# (.NET) et Angular.',
        'Application des bonnes pratiques de développement et d\'architectures modernes.'
      ]
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">À propos de moi</h2>

        <div className="about-grid">
          {/* Colonne de gauche - Infos */}
          <div className="about-left">
            <div className="about-card glass-card">
              <div className="personal-info">
                {infoItems.map((item, index) => (
                  <div key={index} className="info-item">
                    <span className="info-label">
                      {item.icon}
                      {item.label}
                    </span>
                    {item.isLink ? (
                      <a href={item.href} className="info-value info-link">
                        {item.value}
                      </a>
                    ) : (
                      <span className="info-value">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Colonne de droite - Bio, Parcours & Expérience */}
          <div className="about-right">
            <div className="bio-block glass-card">
              <h3 className="subsection-title">Profil Professionnel</h3>
              <p className="bio-text">
                Jeune diplômé en tant que <strong>Technicien Spécialisé en Développement Digital</strong>, option <strong>Full-Stack</strong>, 
                je suis passionné par le développement web et la création d'applications performantes. 
                Au cours de ma formation, j'ai développé plusieurs projets d'envergure en utilisant des technologies modernes telles que PHP, Laravel, React, JavaScript et MySQL.
              </p>
              <p className="bio-text">
                Sérieux, rigoureux et autonome, je recherche activement une opportunité de collaboration où je pourrai mettre mes compétences techniques au service de projets innovants tout en continuant à développer mon expertise technique.
              </p>
            </div>

            {/* Parcours Timeline */}
            <div className="timeline-block glass-card">
              <h3 className="subsection-title">Parcours & Expérience</h3>
              
              <div className="timeline-tabs">
                <div className="timeline-column">
                  <h4 className="column-title">
                    <FaBriefcase style={{ color: 'var(--secondary-color)', marginRight: '8px', verticalAlign: 'middle' }} />
                    Expérience Professionnelle
                  </h4>
                  <div className="timeline">
                    {experiences.map((exp, index) => (
                      <div key={index} className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                          <span className="timeline-date">{exp.year}</span>
                          <h5 className="timeline-title">{exp.title}</h5>
                          <span className="timeline-company">{exp.company}</span>
                          <p className="timeline-desc">{exp.description}</p>
                          <ul className="timeline-bullets">
                            {exp.details.map((detail, dIdx) => (
                              <li key={dIdx}>{detail}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="timeline-column" style={{ marginTop: '30px' }}>
                  <h4 className="column-title">
                    <FaGraduationCap style={{ color: 'var(--secondary-color)', marginRight: '8px', verticalAlign: 'middle' }} />
                    Éducation & Formations
                  </h4>
                  <div className="timeline">
                    {education.map((edu, index) => (
                      <div key={index} className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                          <span className="timeline-date">{edu.year}</span>
                          <h5 className="timeline-title">{edu.title}</h5>
                          <span className="timeline-company">{edu.institution}</span>
                          <p className="timeline-desc">{edu.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="cv-download-block">
              <a 
                href={CV} 
                download="CV_Oussama_Ezahidi.docx"
                className="btn btn-primary"
              >
                📄 Télécharger le CV Complet (Word)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;