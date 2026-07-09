import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Backend & API',
      icon: '⚙️',
      skills: [
        { name: 'PHP', level: 85 },
        { name: 'Laravel', level: 80 },
        { name: 'API REST', level: 85 }
      ]
    },
    {
      category: 'Frontend & UI',
      icon: '🎨',
      skills: [
        { name: 'React', level: 80 },
        { name: 'JavaScript (ES6+)', level: 85 },
        { name: 'HTML5 & CSS3', level: 90 }
      ]
    },
    {
      category: 'Développement Mobile',
      icon: '📱',
      skills: [
        { name: 'Flutter', level: 75 }
      ]
    },
    {
      category: 'Bases de Données',
      icon: '💾',
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'phpMyAdmin', level: 85 }
      ]
    },
    {
      category: 'Langages de Programmation',
      icon: '💻',
      skills: [
        { name: 'PHP', level: 85 },
        { name: 'JavaScript', level: 85 },
        { name: 'Python', level: 70 },
        { name: 'C++', level: 60 }
      ]
    },
    {
      category: 'Outils',
      icon: '🛠️',
      skills: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'Postman', level: 80 },
        { name: 'Jira', level: 75 },
        { name: 'XAMPP', level: 85 }
      ]
    },
    {
      category: 'Architecture & Concepts',
      icon: '🏗️',
      skills: [
        { name: 'MVC', level: 85 },
        { name: 'POO (Programmation Orientée Objet)', level: 85 }
      ]
    },
    {
      category: 'Méthodologies',
      icon: '📋',
      skills: [
        { name: 'Scrum', level: 80 },
        { name: 'Agile', level: 80 }
      ]
    }
  ];

  const certifications = [
    { title: 'SEO Essentials with Semrush', issuer: 'Semrush', year: '2025' },
    { title: 'Programming Advices — Algorithms (Niv. 1 à 3)', issuer: 'Programming Advices', year: '2025' },
    { title: 'Programming Advices — C++ (Niv. 1 & 2)', issuer: 'Programming Advices', year: '2024' }
  ];

  const languages = [
    { name: 'Arabe', level: 'Natif', percentage: 100 },
    { name: 'Français', level: 'Professionnel', percentage: 85 },
    { name: 'Anglais', level: 'Intermédiaire technique', percentage: 75 }
  ];

  const softSkills = [
    { name: 'Esprit d\'équipe', icon: '🤝' },
    { name: 'Résolution de problèmes', icon: '🧩' },
    { name: 'Autonomie', icon: '🎯' },
    { name: 'Apprentissage rapide', icon: '⚡' }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Mes Compétences</h2>
        
        <div className="skills-grid">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="skill-card glass-card">
              <div className="skill-card-header">
                <span className="skill-card-icon">{cat.icon}</span>
                <h3 className="skill-card-title">{cat.category}</h3>
              </div>
              <div className="skill-items-list">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <div className="skill-bar-fill" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Section Certifications, Langues & Soft Skills */}
        <div className="additional-skills-grid">
          {/* Certifications */}
          <div className="additional-card glass-card">
            <h3 className="sub-section-title">📜 Certifications</h3>
            <div className="cert-list">
              {certifications.map((cert, idx) => (
                <div key={idx} className="cert-item">
                  <div className="cert-dot"></div>
                  <div className="cert-content">
                    <h4>{cert.title}</h4>
                    <p>{cert.issuer} • {cert.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Langues */}
          <div className="additional-card glass-card">
            <h3 className="sub-section-title">🗣️ Langues</h3>
            <div className="lang-list">
              {languages.map((lang, idx) => (
                <div key={idx} className="lang-item">
                  <div className="lang-info">
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-level">{lang.level}</span>
                  </div>
                  <div className="lang-bar-bg">
                    <div className="lang-bar-fill" style={{ width: `${lang.percentage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="additional-card glass-card">
            <h3 className="sub-section-title">✨ Compétences Comportementales</h3>
            <div className="soft-grid">
              {softSkills.map((soft, idx) => (
                <div key={idx} className="soft-item glass-card">
                  <span className="soft-icon">{soft.icon}</span>
                  <span className="soft-name">{soft.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;