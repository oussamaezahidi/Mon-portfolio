import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'HTML5', level: 95, icon: '🌐' },
        { name: 'CSS3', level: 90, icon: '🎨' },
        { name: 'JavaScript', level: 85, icon: '🟨' },
        { name: 'React', level: 80, icon: '⚛️' },
      ]
    },
    {
      category: 'Backend',
      skills: [
        { name: 'PHP', level: 80, icon: '🐘' },
        { name: 'Python', level: 75, icon: '🐍' },
        { name: 'MySQL', level: 85, icon: '🐬' },
        { name: 'REST API', level: 80, icon: '🔌' },
        { name: 'C++', level: 40, icon: '⚙️' },
      ]
    },
    {
      category: 'Outils & DevOps',
      skills: [
        { name: 'Git', level: 90, icon: '📚' },
        { name: 'Docker', level: 70, icon: '🐳' },
        { name: 'CI/CD', level: 65, icon: '⚙️' },
        { name: 'VS Code', level: 95, icon: '💻' },
        { name: 'Visual Studio', level: 85, icon: '♾️' },
        { name: 'Jira', level: 80, icon: '🎫' },
        { name: 'Figma', level: 40, icon: '🎨' },
   
      ]
    },
    {
      category: 'Soft Skills',
      skills: [
        { name: 'Résolution de problèmes', level: 90, icon: '🧩' },
        { name: 'Travail d\'équipe', level: 95, icon: '🤝' },
        { name: 'Communication', level: 85, icon: '💬' },
        { name: 'Adaptabilité', level: 90, icon: '🔄' },
        { name: 'Autonomie', level: 85, icon: '🎯' },
        { name: 'Créativité', level: 85, icon: '💡' },
      ]
    }
  ];

  const getLevelColor = (level) => {
    if (level >= 90) return '#2ecc71';
    if (level >= 80) return '#3498db';
    if (level >= 70) return '#f39c12';
    return '#e74c3c';
  };

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Mes Compétences</h2>
        
        <div className="skills-intro">
          <p>
            Je maîtrise un large éventail de technologies modernes 
            et continue d'apprendre chaque jour de nouveaux outils 
            pour rester à jour avec les dernières tendances.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div key={category.category} className="skill-category-card">
              <div className="category-header">
                <h3 className="skill-category-title">{category.category}</h3>
                <span className="category-count">{category.skills.length} compétences</span>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-header">
                      <div className="skill-icon-name">
                        <span className="skill-icon">{skill.icon}</span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    
                    <div className="skill-bar-container">
                      <div 
                        className="skill-bar" 
                        style={{ 
                          width: `${skill.level}%`,
                          backgroundColor: getLevelColor(skill.level)
                        }}
                      >
                        <div className="skill-bar-fill"></div>
                      </div>
                    </div>
                    
                    <div className="skill-level-text">
                      <span className="level-label">
                        {skill.level >= 90 ? 'Expert' : 
                         skill.level >= 80 ? 'Avancé' : 
                         skill.level >= 70 ? 'Intermédiaire' : 'Débutant'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Section Statistiques */}
        <div className="skills-stats">
          <div className="stat-item">
            <div className="stat-number">3</div>
            <div className="stat-label">Projets réalisés</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1+</div>
            <div className="stat-label">Années d'expérience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">15+</div>
            <div className="stat-label">Technologies maîtrisées</div>
          </div>
        </div>

        {/* Section Certifications */}
        <div className="certifications">
          <h3 className="certifications-title">Certifications</h3>
          <div className="certifications-list">
            <div className="certification-item">
              <span className="cert-icon">📜</span>
              <div className="cert-info">
                <h4>SEO Essentials with Semrush</h4>
                <p>Semrush - 2025</p>
              </div>
            </div>
            <div className="certification-item">
              <span className="cert-icon">📜</span>
              <div className="cert-info">
                <h4>Programming Foundations - Level 1</h4>
                <p>Programming Advices</p>
              </div>
            </div>
            <div className="certification-item">
              <span className="cert-icon">📜</span>
              <div className="cert-info">
                <h4>Introduction to Programming with C++ – Level 1</h4>
                <p>Programming Advices</p>
              </div>
            </div>
            <div className="certification-item">
              <span className="cert-icon">📜</span>
              <div className="cert-info">
                <h4>Algorithms & Problem-Solving Level 1</h4>
                <p>Programming Advices</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;