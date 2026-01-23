import React from 'react';
import './About.css';
import profileImg from '../../assets/images/photoProfil.jpeg';
import CV from '../../assets/pdf/CV_2025-12-26_Oussama_Ezahidi (1).pdf';

const About = () => {
  const skills = [
    { category: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React'] },
    { category: 'Backend', items: ['PHP', 'Python', 'MySQL', 'REST API', 'C++'] },
    { category: 'Outils', items: ['Git', 'Jira', 'Visual Studio', 'VS Code'] },
  ];

  const experiences = [
    {
      year: '2023 - Présent',
      title: 'Développeur Junior',
      company: 'CMC Casablanca Nouaceur',
      description: 'Actuellement en 2ème année de formation en développement digital Fullstack à CMC Casablanca Nouaceur.'
    },
    {
      year: '2023 - 2024',
      title: 'Début de Formation',
      company: 'CMC Casablanca Nouaceur',
      description: 'Première année de développement digital. Acquisition des bases solides en programmation.'
    },
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          
          {/* Section Titre & Introduction */}
          <div className="about-header">
            <h2 className="section-title">À propos de moi</h2>
            <div className="about-intro">
              <p>
                Passionné par le développement web, je suis actuellement en formation 
                Fullstack. Je me spécialise dans la création d'applications modernes.
              </p>
              <p>
                Mon objectif est de créer des expériences utilisateur 
                exceptionnelles qui allient performance, accessibilité et design.
              </p>
            </div>
          </div>

          <div className="about-grid">
            
            {/* Colonne de gauche - Photo & Infos */}
            <div className="about-left">
              <div className="about-image">
                <div className="image-wrapper">
                  <img src={profileImg} alt="Oussama Ezahidi" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} />
                </div>
              </div>
              
              <div className="personal-info">
                <div className="info-item">
                  <span className="info-label">📍 Localisation</span>
                  <span className="info-value">Casablanca, Maroc</span>
                </div>
                <div className="info-item">
                  <span className="info-label">💼 Disponibilité</span>
                  <span className="info-value">Disponible pour missions</span>
                </div>
                <div className="info-item">
                  <span className="info-label">🎓 Formation</span>
                  <span className="info-value">2ème année (En cours)</span>
                </div>
                <div className="info-item">
                  <span className="info-label">💻 Expérience</span>
                  <span className="info-value">Junior</span>
                </div>
              </div>
            </div>

            {/* Colonne de droite - Compétences & Expériences */}
            <div className="about-right">
              
              {/* Section Compétences */}
              <div className="skills-section">
                <h3 className="subsection-title">Compétences Techniques</h3>
                <div className="skills-container">
                  {skills.map((skillGroup) => (
                    <div key={skillGroup.category} className="skill-category">
                      <h4 className="skill-category-title">{skillGroup.category}</h4>
                      <div className="skill-tags">
                        {skillGroup.items.map((skill) => (
                          <span key={skill} className="skill-tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section Expériences */}
              <div className="experience-section">
                <h3 className="subsection-title">Parcours Professionnel</h3>
                <div className="timeline">
                  {experiences.map((exp, index) => (
                    <div key={index} className="timeline-item">
                      <div className="timeline-marker"></div>
                      <div className="timeline-content">
                        <span className="timeline-year">{exp.year}</span>
                        <h4 className="timeline-title">{exp.title}</h4>
                        <span className="timeline-company">{exp.company}</span>
                        <p className="timeline-description">{exp.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section Téléchargement CV */}
              <div className="cv-section">
                <a 
                  href={CV} 
                  download="CV_Oussama_Ezahidi.pdf"
                  className="btn btn-primary cv-download"
                >
                  📄 Télécharger mon CV
                </a>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;