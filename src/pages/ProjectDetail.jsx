import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import projectsData from '../assets/data/projectsData';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuler un chargement
    setTimeout(() => {
      const foundProject = projectsData.find(p => p.id === parseInt(id));
      setProject(foundProject);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="project-detail loading">
        <div className="container">
          <div className="loading-spinner"></div>
          <p>Chargement du projet...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="project-detail not-found">
        <div className="container">
          <h1>Projet non trouvé</h1>
          <p>Le projet que vous recherchez n'existe pas.</p>
          <Link to="/" className="btn btn-primary">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  const relatedProjects = projectsData
    .filter(p => p.id !== project.id && p.category === project.category)
    .slice(0, 3);

  return (
    <div className="project-detail">
      {/* Hero Section */}
      <section className="project-hero">
        <div className="container">
          <div className="project-hero-content">
            <div className="project-breadcrumb">
              <Link to="/">Accueil</Link>
              <span> / </span>
              <Link to="/#projects">Projets</Link>
              <span> / </span>
              <span>{project.title}</span>
            </div>
            
            <h1 className="project-title">{project.title}</h1>
            <p className="project-subtitle">{project.description}</p>
            
            <div className="project-meta">
              <div className="meta-item">
                <span className="meta-label">Catégorie :</span>
                <span className="meta-value">
                  {project.category === 'react' ? 'React' :
                   project.category === 'mobile' ? 'Mobile' : project.category}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Date :</span>
                <span className="meta-value">{project.date || '2024'}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Statut :</span>
                <span className={`meta-value ${project.status === 'En cours' ? 'status-pending' : 'status-completed'}`}>{project.status || 'Complété'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Image */}
      <section className="project-image-section">
        <div className="container">
          <div className="project-image-main">
            <img src={project.image} alt={project.title} style={{ width: '100%', height: 'auto', maxHeight: '600px', objectFit: 'cover', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
          </div>
        </div>
      </section>

      {/* Project Content */}
      <section className="project-content-section">
        <div className="container">
          <div className="project-layout">
            
            {/* Main Content */}
            <div className="project-main">
              
              {/* Overview */}
              <div className="project-section">
                <h2>Vue d'ensemble</h2>
                <div className="overview-content">
                  {project.overview ? (
                    <p dangerouslySetInnerHTML={{ __html: project.overview }} />
                  ) : (
                    <p>
                      Ce projet est une démonstration de mes compétences en développement {project.category}. Il intègre les meilleures pratiques et montre mon approche du développement moderne.
                    </p>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="project-section">
                <h2>Fonctionnalités Principales</h2>
                <div className="features-grid">
                  {project.features.map((feature, index) => (
                    <div key={index} className="feature-card">
                      <div className="feature-number">{index + 1}</div>
                      <h3 className="feature-title">Fonctionnalité {index + 1}</h3>
                      <p className="feature-description">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Challenges & Solutions */}
              <div className="project-section">
                <h2>Défis et Solutions</h2>
                <div className="challenges-grid">
                  <div className="challenge-card">
                    <h3>🎯 Défis Rencontrés</h3>
                    <ul>
                      <li>Optimisation des performances pour les grands volumes de données</li>
                      <li>Gestion des états complexes dans l'application</li>
                      <li>Intégration avec des APIs tierces</li>
                      <li>Maintenabilité du code à long terme</li>
                    </ul>
                  </div>
                  <div className="challenge-card">
                    <h3>💡 Solutions Implémentées</h3>
                    <ul>
                      <li>Utilisation de memoization et de lazy loading</li>
                      <li>Architecture basée sur les hooks et context API</li>
                      <li>Wrapper d'API avec gestion des erreurs</li>
                      <li>Tests unitaires et d'intégration complets</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Code Snippets */}
              <div className="project-section">
                <h2>Extraits de Code</h2>
                <div className="code-snippet">
                  <div className="code-header">
                    <span className="code-language">JavaScript / React</span>
                    <button className="copy-btn">📋 Copier</button>
                  </div>
                  <pre className="code-content">
                    {`// Exemple de composant React
import React, { useState, useEffect } from 'react';

const ${project.title.replace(/\s+/g, '')}Component = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch('/api/data');
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="${project.category}-component">
      <h2>Données du Projet</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default ${project.title.replace(/\s+/g, '')}Component;`}
                  </pre>
                </div>
              </div>

            </div>

            {/* Sidebar */}
            <div className="project-sidebar">
              
              {/* Technologies */}
              <div className="sidebar-section">
                <h3>Technologies Utilisées</h3>
                <div className="technologies-list">
                  {project.technologies.map((tech) => (
                    <div key={tech} className="technology-item">
                      <span className="tech-icon">⚙️</span>
                      <span className="tech-name">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="sidebar-section">
                <h3>Liens du Projet</h3>
                <div className="project-links">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <span className="link-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    </span>
                    <span className="link-text">Code Source</span>
                  </a>
                  <a 
                    href="/#contact"
                    className="project-link"
                  >
                    <span className="link-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
                    </span>
                    <span className="link-text">Discuter du projet</span>
                  </a>
                </div>
              </div>

              {/* Stats */}
              <div className="sidebar-section">
                <h3>Statistiques</h3>
                <div className="project-stats">
                  <div className="stat-item">
                    <span className="stat-number">{project.technologies.length}</span>
                    <span className="stat-label">Technologies</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">{project.features.length}</span>
                    <span className="stat-label">Fonctionnalités</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">4</span>
                    <span className="stat-label">Mois</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">5000+</span>
                    <span className="stat-label">Lignes de code</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="related-projects">
          <div className="container">
            <h2>Projets Similaires</h2>
            <div className="projects-grid">
              {relatedProjects.map((relatedProject) => (
                <div key={relatedProject.id} className="related-project-card">
                  <div className="related-project-image">
                    <img src={relatedProject.image} alt={relatedProject.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="related-project-content">
                    <h3>{relatedProject.title}</h3>
                    <p>{relatedProject.description}</p>
                    <div className="tech-tags">
                      {relatedProject.technologies.slice(0, 3).map(tech => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    <Link 
                      to={`/project/${relatedProject.id}`}
                      className="btn btn-secondary"
                    >
                      Voir les détails
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation */}
      <section className="project-navigation">
        <div className="container">
          <div className="nav-buttons">
            <Link to="/#projects" className="btn btn-primary">
              ← Retour aux projets
            </Link>
            <a href="/#contact" className="btn btn-secondary">
              Discuter d'un projet similaire →
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ProjectDetail;