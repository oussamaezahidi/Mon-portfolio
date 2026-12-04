import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  const timelineData = [
    {
      year: 'Mars - Avril 2026',
      title: 'Stagiaire Développeur Web',
      company: 'AFMA Group (Casablanca)',
      description: 'Contribution au développement d\'une application interne d\'AFMA Group en collaboration étroite avec l\'équipe technique.',
      achievements: [
        'Prise en main et utilisation d\'Angular et C# (.NET)',
        'Mise à jour et optimisation de fonctionnalités existantes',
        'Collaboration d\'équipe en environnement Agile structuré'
      ]
    },
    {
      year: '2024 - 2026',
      title: 'Technicien Spécialisé — Développement Digital',
      company: 'CMC Casablanca-Settat (OFPPT)',
      description: 'Formation approfondie en ingénierie logicielle Full-Stack (Frontend, Backend, bases de données, applications mobiles).',
      achievements: [
        'Conception d\'architectures web basées sur MVC et API REST',
        'Maîtrise des écosystèmes Laravel, React et Flutter',
        'Réalisation d\'une plateforme éducative complète (EduDev) pour le projet de fin d\'études'
      ]
    },
    {
      year: '2025 - 2026',
      title: 'Certificat Qualifiant en Entrepreneuriat',
      company: 'CMC Casablanca-Settat',
      description: 'Formation qualifiante axée sur l\'innovation, la gestion de projet et l\'esprit d\'entreprise.',
      achievements: [
        'Élaboration de business plans et études de faisabilité de projets digitaux',
        'Renforcement de l\'autonomie et de la prise d\'initiative'
      ]
    },
    {
      year: '2022',
      title: 'Baccalauréat Sciences Physiques',
      company: 'Lycée OMAR IBNO LKHATAB',
      description: 'Obtention du baccalauréat scientifique, validant mes compétences en raisonnement logique et calcul analytique.',
      achievements: [
        'Introduction à l\'algorithmique et aux bases des sciences physiques',
        'Orientation vers les métiers du digital et du génie logiciel'
      ]
    }
  ];

  const passions = [
    {
      icon: '💻',
      title: 'Développement Web',
      description: 'Conception d\'interfaces utilisateur esthétiques et de backends robustes.'
    },
    {
      icon: '📱',
      title: 'Applications Mobiles',
      description: 'Création d\'expériences multiplateformes interactives avec Flutter.'
    },
    {
      icon: '🏗️',
      title: 'Architecture Logicielle',
      description: 'Mise en place de structures maintenables et découplées (API REST, MVC).'
    },
    {
      icon: '⚡',
      title: 'Optimisation & Clean Code',
      description: 'Écriture d\'un code clair, structuré, réutilisable et performant.'
    },
    {
      icon: '🤝',
      title: 'Esprit d\'Équipe',
      description: 'Partage de connaissances et collaboration efficace en méthodologie Scrum.'
    },
    {
      icon: '📚',
      title: 'Veille Technologique',
      description: 'Apprentissage permanent pour maîtriser les derniers standards industriels.'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-hero-title">Mon Parcours</h1>
            <p className="about-hero-subtitle">
              Découvrez en détail mon histoire académique, mes réalisations professionnelles et mes domaines de passion.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title">Éducation & Expérience</h2>
          <div className="timeline-page">
            {timelineData.map((item, index) => (
              <div key={index} className="timeline-page-item glass-card">
                <div className="timeline-page-header">
                  <span className="timeline-page-year">{item.year}</span>
                  <h3 className="timeline-page-title">{item.title}</h3>
                  <span className="timeline-page-company">{item.company}</span>
                </div>
                <p className="timeline-page-description">{item.description}</p>
                
                <div className="achievements">
                  <h4>Réalisations clés :</h4>
                  <ul>
                    {item.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Passions Section */}
      <section className="passions-section">
        <div className="container">
          <h2 className="section-title">Mes Secteurs d'Intérêt</h2>
          
          <div className="passions-grid">
            {passions.map((passion, index) => (
              <div key={index} className="passion-card glass-card">
                <div className="passion-icon">{passion.icon}</div>
                <h3 className="passion-title">{passion.title}</h3>
                <p className="passion-description">{passion.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <h2>Prêt à collaborer ?</h2>
          <p>
            Vous recherchez un développeur motivé, polyvalent et rigoureux pour renforcer votre équipe technique ?
          </p>
          <div className="cta-buttons">
            <a href={`${process.env.PUBLIC_URL}/#contact`} className="btn btn-primary">
              Me contacter ✉️
            </a>
            <a href={`${process.env.PUBLIC_URL}/#projects`} className="btn btn-secondary">
              Voir mes réalisations 🚀
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
