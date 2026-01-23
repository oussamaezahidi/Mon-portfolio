import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-image">
        <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div className="project-overlay">
          <div className="overlay-content">
            <h4>Technologies:</h4>
            <div className="tech-tags">
              {project.technologies.map(tech => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        
        <div className="project-features">
          <h4>Fonctionnalités:</h4>
          <ul>
            {project.features.slice(0, 3).map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
        
        <div className="project-links">
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="project-link"
          >
            Code
          </a>
          <Link 
            to={`/project/${project.id}`}
            className="project-link details"
          >
            Détails
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;