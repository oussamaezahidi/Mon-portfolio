import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card glass-card">
      <div className="project-image">
        <img src={project.image} alt={project.title} className="project-img-el" />
        <span className="project-badge">
          {project.category === 'web' ? 'Web / Full-stack' : 'Mobile'}
        </span>
      </div>
      
      <div className="project-content">
        <h3 className="project-title-text">{project.title}</h3>
        <p className="project-desc-text">{project.description}</p>
        
        <div className="tech-tags">
          {project.technologies.slice(0, 4).map(tech => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
          {project.technologies.length > 4 && (
            <span className="tech-tag tech-tag-more">+{project.technologies.length - 4}</span>
          )}
        </div>
        
        <div className="project-links">
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-secondary link-btn"
          >
            GitHub
          </a>
          <Link 
            to={`/project/${project.id}`}
            className="btn btn-primary link-btn"
          >
            Détails ➔
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;