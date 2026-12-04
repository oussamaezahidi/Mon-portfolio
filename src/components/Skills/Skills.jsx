import React from 'react';
import { 
  FaServer, FaLaptopCode, FaMobileAlt, FaDatabase, FaCode, 
  FaTools, FaProjectDiagram, FaTasks, FaCertificate, FaLanguage, 
  FaUserCheck, FaUsers, FaBrain, FaBullseye, FaLightbulb 
} from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Backend & API',
      icon: <FaServer style={{ color: '#4F46E5' }} />,
      skills: [
        { name: 'PHP' },
        { name: 'Laravel' },
        { name: 'Java' },
        { name: 'API REST' },
        { name: 'Authentification JWT' },
        { name: 'Gestion des rôles' }
      ]
    },
    {
      category: 'Frontend & UI',
      icon: <FaLaptopCode style={{ color: '#0ea5e9' }} />,
      skills: [
        { name: 'React' },
        { name: 'JavaScript (ES6+)' },
        { name: 'HTML5 & CSS3' },
        { name: 'Angular (notions)' }
      ]
    },
    {
      category: 'Développement Mobile',
      icon: <FaMobileAlt style={{ color: '#10b981' }} />,
      skills: [{ name: 'Flutter' }]
    },
    {
      category: 'Bases de Données',
      icon: <FaDatabase style={{ color: '#f59e0b' }} />,
      skills: [
        { name: 'MySQL' },
        { name: 'MongoDB' }
      ]
    },
    {
      category: 'Langages de Programmation',
      icon: <FaCode style={{ color: '#3b82f6' }} />,
      skills: [
        { name: 'Java' },
        { name: 'PHP' },
        { name: 'JavaScript' },
        { name: 'Python' },
        { name: 'C++' },
        { name: 'C# (notions)' }
      ]
    },
    {
      category: 'Outils',
      icon: <FaTools style={{ color: '#64748b' }} />,
      skills: [
        { name: 'Git & GitHub' },
        { name: 'Postman' },
        { name: 'Jira' },
        { name: 'XAMPP' },
        { name: 'phpMyAdmin' }
      ]
    },
    {
      category: 'Architecture & Concepts',
      icon: <FaProjectDiagram style={{ color: '#8b5cf6' }} />,
      skills: [
        { name: 'MVC' },
        { name: 'UML' },
        { name: 'POO (Programmation Orientée Objet)' }
      ]
    },
    {
      category: 'Modélisation & Méthodologies',
      icon: <FaTasks style={{ color: '#ec4899' }} />,
      skills: [
        { name: 'Merise' },
        { name: 'MCD' },
        { name: 'MLD' },
        { name: 'Scrum' },
        { name: 'Agile' }
      ]
    }
  ];

  const certifications = [
    { title: 'SEO Essentials with Semrush', issuer: 'Semrush' },
    { title: 'Programming Advices — Algorithms (Niv. 1 à 3)', issuer: 'Programming Advices' },
    { title: 'Programming Advices — C++ (Niv. 1 & 2)', issuer: 'Programming Advices' }
  ];

  const languages = [
    { name: 'Arabe', level: 'Natif' },
    { name: 'Français', level: 'Professionnel' },
    { name: 'Anglais', level: 'Intermédiaire technique' }
  ];

  const softSkills = [
    { name: "Esprit d'équipe", icon: <FaUsers style={{ color: '#3b82f6' }} /> },
    { name: 'Résolution de problèmes', icon: <FaBrain style={{ color: '#ec4899' }} /> },
    { name: 'Autonomie', icon: <FaBullseye style={{ color: '#ef4444' }} /> },
    { name: 'Apprentissage rapide', icon: <FaLightbulb style={{ color: '#eab308' }} /> }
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
                    <span className="skill-name">{skill.name}</span>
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
            <h3 className="sub-section-title">
              <FaCertificate style={{ color: '#f59e0b', marginRight: '8px' }} /> 
              Certifications
            </h3>
            <div className="cert-list">
              {certifications.map((cert, idx) => (
                <div key={idx} className="cert-item">
                  <div className="cert-dot"></div>
                    <div className="cert-content">
                    <h4>{cert.title}</h4>
                    <p>{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Langues */}
          <div className="additional-card glass-card">
            <h3 className="sub-section-title">
              <FaLanguage style={{ color: '#3b82f6', marginRight: '8px' }} /> 
              Langues
            </h3>
            <div className="lang-list">
              {languages.map((lang, idx) => (
                <div key={idx} className="lang-item">
                  <div className="lang-info">
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-level">{lang.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="additional-card glass-card">
            <h3 className="sub-section-title">
              <FaUserCheck style={{ color: '#10b981', marginRight: '8px' }} /> 
              Compétences Comportementales
            </h3>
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
