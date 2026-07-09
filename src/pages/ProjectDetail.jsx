import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import projectsData from '../assets/data/projectsData';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      const foundProject = projectsData.find(p => p.id === parseInt(id));
      setProject(foundProject);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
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
              <a href="/#projects">Projets</a>
              <span> / </span>
              <span>{project.title}</span>
            </div>
            
            <h1 className="project-title">{project.title}</h1>
            <p className="project-subtitle">{project.description}</p>
            
            <div className="project-meta">
              <div className="meta-item">
                <span className="meta-label">Catégorie :</span>
                <span className="meta-value">
                  {project.category === 'web' ? 'Web / Full-stack' : 'Mobile'}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Date :</span>
                <span className="meta-value">{project.date}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Statut :</span>
                <span className={`meta-value ${project.status === 'En cours' ? 'status-pending' : 'status-completed'}`}>{project.status}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Image */}
      <section className="project-image-section">
        <div className="container">
          <div className="project-image-main glass-card">
            <img src={project.image} alt={project.title} className="project-main-img" />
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
              <div className="project-section glass-card">
                <h2>Vue d'ensemble</h2>
                <div className="overview-content">
                  <p dangerouslySetInnerHTML={{ __html: project.overview }} />
                </div>
              </div>

              {/* Features */}
              <div className="project-section glass-card">
                <h2>Fonctionnalités Principales</h2>
                <div className="features-grid">
                  {project.features.map((feature, index) => (
                    <div key={index} className="feature-card glass-card">
                      <div className="feature-number">{index + 1}</div>
                      <p className="feature-description">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Challenges & Solutions */}
              {project.challenges && (
                <div className="project-section glass-card">
                  <h2>Défis et Solutions</h2>
                  <div className="challenges-grid">
                    <div className="challenge-card glass-card">
                      <h3>🎯 Défis Rencontrés</h3>
                      <ul>
                        {project.challenges.encountered.map((challenge, cIdx) => (
                          <li key={cIdx}>{challenge}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="challenge-card glass-card">
                      <h3>💡 Solutions Implémentées</h3>
                      <ul>
                        {project.challenges.solved.map((solution, sIdx) => (
                          <li key={sIdx}>{solution}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Code Snippets */}
              {project.codeSnippet && (
                <div className="project-section glass-card">
                  <h2>Extrait de Code</h2>
                  <div className="code-snippet glass-card">
                    <div className="code-header">
                      <span className="code-language">
                        {project.category === 'web' ? 'PHP / JavaScript' : 'Dart / Flutter'}
                      </span>
                    </div>
                    <pre className="code-content">
                      <code>{project.codeSnippet}</code>
                    </pre>
                  </div>
                </div>
              )}

            </div>

            {/* Sidebar */}
            <div className="project-sidebar">
              
              {/* Technologies */}
              <div className="sidebar-section glass-card">
                <h3>Technologies</h3>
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
              <div className="sidebar-section glass-card">
                <h3>Liens du Projet</h3>
                <div className="project-sidebar-links">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    Code Source (GitHub)
                  </a>
                  <a 
                    href="/#contact"
                    className="btn btn-secondary"
                    style={{ width: '100%', marginTop: '12px' }}
                  >
                    Discuter du projet
                  </a>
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
            <h2 className="section-title">Projets Similaires</h2>
            <div className="related-grid">
              {relatedProjects.map((relatedProject) => (
                <div key={relatedProject.id} className="related-project-card glass-card">
                  <div className="related-project-image">
                    <img src={relatedProject.image} alt={relatedProject.title} />
                  </div>
                  <div className="related-project-content">
                    <h3>{relatedProject.title}</h3>
                    <p>{relatedProject.description}</p>
                    <Link 
                      to={`/project/${relatedProject.id}`}
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: '15px' }}
                    >
                      Détails ➔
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
            <Link to="/#projects" className="btn btn-secondary">
              ← Retour aux projets
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ProjectDetail;