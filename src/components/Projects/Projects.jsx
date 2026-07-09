import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import projectsData from '../../assets/data/projectsData';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  
  const categories = ['all', 'web', 'mobile'];
  
  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(project => project.category === filter);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Mes Projets</h2>
        
        {/* Filtres */}
        <div className="filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category === 'all' ? 'Tous' : 
               category === 'web' ? 'Web / Full-stack' :
               category === 'mobile' ? 'Mobile' : category}
            </button>
          ))}
        </div>
        
        {/* Grille de projets */}
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        
        {/* Message si aucun projet */}
        {filteredProjects.length === 0 && (
          <div className="no-projects">
            <p>Aucun projet trouvé dans cette catégorie.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;