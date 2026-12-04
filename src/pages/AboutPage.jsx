import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  const timelineData = [
    {
      year: '3e année — en cours',
      title: 'Licence en Génie Logiciel',
      company: 'ESTEM',
      description: 'Licence en cours à l’ESTEM.',
      achievements: []
    },
    {
      year: 'Mars - Avril 2026',
      title: 'Stagiaire Développeur Web',
      company: 'AFMA Group (Casablanca)',
      description: 'Contribution au développement d\'une application interne d\'AFMA Group en collaboration étroite avec l\'équipe technique.',
      achievements: [
        'Contribution à la mise à jour et à l’optimisation de fonctionnalités de l’application interne.',
        'Prise en main et utilisation de C# (.NET) et d’Angular sur l’application.',
        'Application des bonnes pratiques dans un environnement structuré et compréhension d’une architecture web moderne.',
        'Travail en équipe de développeurs.'
      ]
    },
    {
      year: '2024 - 2026',
      title: 'Technicien Spécialisé — Développement Digital',
      company: 'CMC Casablanca-Settat (OFPPT)',
      description: 'Technicien Spécialisé en Développement Digital, option Full-Stack (OFPPT).',
      achievements: [
        'Conception d\'architectures web basées sur MVC et API REST',
        'Projets réalisés avec Laravel, React et Flutter',
        'EduDev, plateforme de gestion des ressources pédagogiques pour le projet de fin d\'études'
      ]
    },
    {
      year: '2025 - 2026',
      title: 'Certificat Qualifiant en Entrepreneuriat',
      company: 'CMC Casablanca-Settat',
      description: 'Certificat qualifiant en entrepreneuriat à la CMC Casablanca-Settat.',
      achievements: []
    },
    {
      year: '2022',
      title: 'Baccalauréat Sciences Physiques',
      company: 'Lycée OMAR IBNO LKHATAB',
      description: 'Baccalauréat en Sciences Physiques.',
      achievements: []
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
                
                {item.achievements.length > 0 && <div className="achievements">
                  <h4>Réalisations clés :</h4>
                  <ul>
                    {item.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>}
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
