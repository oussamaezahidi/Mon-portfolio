import React from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaGraduationCap, FaBriefcase } from 'react-icons/fa';
import './About.css';
import CV from '../../assets/pdf/CV_Oussama_Ezahidi.pdf';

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
      value: 'Licence Génie Logiciel — ESTEM (3e année)'
    },
    { 
      label: 'Disponibilité', 
      icon: <FaBriefcase style={{ marginRight: '8px', color: 'var(--secondary-color)', fontSize: '0.9rem' }} />, 
      value: 'Disponible immédiatement'
    }
  ];

  const education = [
    {
      year: '3e année — en cours',
      title: 'Licence en Génie Logiciel',
      institution: 'ESTEM',
      description: 'Licence en cours à l’ESTEM.'
    },
    {
      year: '2024 - 2026',
      title: 'Technicien Spécialisé — Développement Digital (Full-Stack)',
      institution: 'CMC Casablanca-Settat (OFPPT)',
      description: 'Diplôme de Technicien Spécialisé en Développement Digital, option Full-Stack (OFPPT).'
    },
    {
      year: '2025 - 2026',
      title: 'Certificat Qualifiant en Entrepreneuriat',
      institution: 'CMC Casablanca-Settat',
      description: 'Certificat qualifiant en entrepreneuriat.'
    },
    {
      year: '2022',
      title: 'Baccalauréat Sciences Physiques',
      institution: 'Lycée OMAR IBNO LKHATAB',
      description: 'Baccalauréat en Sciences Physiques.'
    }
  ];

  const experiences = [
    {
      year: 'Mars - Avril 2026',
      title: 'Stagiaire Développeur Web',
      company: 'AFMA Group (Casablanca)',
      description: 'Participation au développement et à l\'amélioration d\'une application interne de l\'entreprise.',
      details: [
        'Contribution à la mise à jour et à l’optimisation de fonctionnalités d’une application interne, au sein d’une équipe de développeurs.',
        'Prise en main et utilisation de C# (.NET) et d’Angular sur l’application.',
        'Application des bonnes pratiques de développement dans un environnement structuré.',
        'Compréhension d’une architecture web moderne et travail en équipe.'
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
                Développeur Full Stack Junior, diplômé <strong>Technicien Spécialisé en Développement Digital (OFPPT)</strong> et étudiant en <strong>Licence en Génie Logiciel à l’ESTEM</strong> (3e année).
                Je conçois des applications web et mobiles avec Laravel, React, PHP, Java, JavaScript, Flutter et MySQL, et développe des API REST sécurisées par JWT avec gestion des rôles.
              </p>
              <p className="bio-text">
                Autonome, à l’aise en équipe et rapide à apprendre, je recherche une première opportunité professionnelle pour contribuer à des projets concrets.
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
                download="CV_Oussama_Ezahidi.pdf"
                className="btn btn-primary"
              >
                📄 Télécharger le CV Complet (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
