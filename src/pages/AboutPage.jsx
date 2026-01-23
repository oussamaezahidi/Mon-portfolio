import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  const timelineData = [
    {
      year: 'Présent',
      title: 'Développement Digital Fullstack',
      company: 'CMC Casablanca Nouaceur',
      description: 'Actuellement en 2ème année de formation. Focus sur le développement d\'applications web complètes.',
      achievements: [
        'Maîtrise de React et PHP',
        'Réalisation de projets pratiques',
        'Architecture MVC et API REST'
      ]
    },
    {
      year: '2023 - 2024',
      title: 'Début de Formation',
      company: 'CMC Casablanca Nouaceur',
      description: 'Première année de développement digital. Acquisition des bases solides en programmation et algorithmique.',
      achievements: [
        'Algorithmique & C++',
        'Bases du développement Web (HTML/CSS/JS)',
        'Gestion de base de données',
        'Développement Backend avec PHP'
      ]
    },
    {
      year: '2023',
      title: 'Baccalauréat',
      company: 'Lycée',
      description: 'Obtention du Baccalauréat, point de départ de mon parcours dans l\'informatique.',
      achievements: [
        'Orientation vers le développement',
        'Découverte de la programmation'
      ]
    }
  ];

  const passions = [
    {
      icon: '💻',
      title: 'Coding',
      description: 'Passionné par l\'écriture de code propre et maintenable'
    },
    {
      icon: '📚',
      title: 'Apprentissage',
      description: 'Toujours à la recherche de nouvelles technologies à apprendre'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Création d\'interfaces intuitives et agréables à utiliser'
    },
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'Exploration des dernières tendances tech'
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description: 'Travail en équipe et partage de connaissances'
    },
    {
      icon: '⚡',
      title: 'Performance',
      description: 'Optimisation des applications pour la vitesse'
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
              Découvrez mon histoire, mes valeurs et ma passion pour le développement web
            </p>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="bio-section">
        <div className="container">
          <div className="bio-content">
            <div className="bio-image">
              <div className="bio-image-placeholder">
                <span>Photo professionnelle</span>
              </div>
            </div>
            <div className="bio-text">
              <h2>Qui suis-je ?</h2>
              <p>
                Je suis un développeur web passionné, actuellement en 2ème année de formation 
                Fullstack. Mon parcours est motivé par la curiosité et l'envie de créer 
                des applications modernes et performantes.
              </p>
              <p>
                Au fil des années, j'ai travaillé sur divers projets allant de 
                simples sites vitrines à des applications web complexes. 
                Chaque projet est pour moi une opportunité d'apprendre et de 
                progresser.
              </p>
              <p>
                Je crois fermement en l'apprentissage continu et passe 
                régulièrement du temps à explorer de nouvelles technologies 
                et méthodologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title">Mon Parcours Professionnel</h2>
          <div className="timeline">
            {timelineData.map((item, index) => (
              <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <div className="timeline-year">{item.year}</div>
                  <h3 className="timeline-title">{item.title}</h3>
                  <div className="timeline-company">{item.company}</div>
                  <p className="timeline-description">{item.description}</p>
                  
                  <div className="achievements">
                    <h4>Réalisations :</h4>
                    <ul>
                      {item.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Passions Section */}
      <section className="passions-section">
        <div className="container">
          <h2 className="section-title">Mes Passions</h2>
          <p className="section-subtitle">
            Ce qui me motive au quotidien dans mon travail
          </p>
          
          <div className="passions-grid">
            {passions.map((passion, index) => (
              <div key={index} className="passion-card">
                <div className="passion-icon">{passion.icon}</div>
                <h3 className="passion-title">{passion.title}</h3>
                <p className="passion-description">{passion.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="philosophy-section">
        <div className="container">
          <div className="philosophy-content">
            <h2>Ma Philosophie de Développement</h2>
            
            <div className="principles">
              <div className="principle">
                <h3>📝 Code Propre</h3>
                <p>
                  J'accorde une importance primordiale à l'écriture de code 
                  propre, maintenable et bien documenté.
                </p>
              </div>
              
              <div className="principle">
                <h3>🚀 Performance</h3>
                <p>
                  L'optimisation des performances est au cœur de ma démarche 
                  pour offrir la meilleure expérience utilisateur.
                </p>
              </div>
              
              <div className="principle">
                <h3>🔧 Maintenance</h3>
                <p>
                  Je conçois des applications pensées pour évoluer dans le 
                  temps et faciliter leur maintenance.
                </p>
              </div>
              
              <div className="principle">
                <h3>🎯 User-Centric</h3>
                <p>
                  L'utilisateur final est toujours au centre de mes 
                  préoccupations lors du développement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <h2>Travaillons ensemble !</h2>
          <p>
            Vous avez un projet en tête ? Discutons de la meilleure 
            façon de le réaliser ensemble.
          </p>
          <div className="cta-buttons">
            <a href="/#contact" className="btn btn-primary">
              Me contacter
            </a>
            <a href="/#projects" className="btn btn-secondary">
              Voir mes projets
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
