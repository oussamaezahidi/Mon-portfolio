import project1 from '../images/OussMeteo.png';
import project2 from '../images/portfolio.jpg';
import project3 from '../images/monemaster.jpeg';

const projectsData = [
  {
    id: 1,
    title: 'OussMeteo',
    description: 'Application météo intuitive développée avec React, offrant des prévisions en temps réel via l\'intégration d\'API externes.',
    category: 'react',
    technologies: ['React', 'React Router', 'Hooks (useState, useEffect)', 'Fetch API', 'OpenWeatherMap API'],
    image: project1,
    github: 'https://github.com/oussamaezahidi/react-weather-app',
    features: [
      'Recherche météo par nom de ville',
      'Données en temps réel',
      'Affichage de la température et des conditions',
      'Navigation entre les pages',
    ],
    status: 'Complété',
    date: '2026',
    overview: `OussMeteo est une application web réactive conçue pour fournir des informations météorologiques précises et instantanées pour n'importe quelle ville dans le monde. Ce projet illustre la maîtrise des concepts fondamentaux de React, notamment la gestion d'état, les hooks et l'intégration d'API RESTful (OpenWeatherMap), tout en offrant une interface utilisateur épurée et ergonomique.`
  },
  {
    id: 2,
    title: 'Mon Portfolio',
    description: 'Plateforme personnelle interactive mettant en valeur mon parcours professionnel, mes compétences techniques et mes réalisations.',
    category: 'react',
    technologies: ['React', 'CSS3', 'Vite', 'Responsive Design'],
    image: project2,
    github: 'https://github.com/oussamaezahidi/Mon-portfolio',
    features: [
      'Navigation fluide',
      'Animations CSS',
      'Formulaire de contact',
      'Design moderne',
    ],
    status: 'Complété',
    date: '2026',
    overview: `Ce portfolio numérique est une vitrine de mon expertise en développement web. Conçu avec React et Vite, il propose une navigation fluide et une expérience utilisateur optimisée. Il démontre ma capacité à concevoir des interfaces modernes et responsives, intégrant des animations subtiles et une structure de code maintenable pour présenter efficacement mes projets et mon profil.`
  },
  {
    id: 3,
    title: 'MoneyMaster',
    description: 'Solution mobile complète de gestion financière personnelle. Contribution majeure au développement Backend et à l\'architecture API.',
    category: 'mobile',
    technologies: ['PHP', 'MySQL', 'REST API', 'Mobile Integration'],
    image: project3,
    github: 'https://github.com/dryofficer21/MoneyMaster',
    features: [
      'Conception et développement d\'API REST',
      'Gestion de base de données MySQL',
      'Collaboration avec l\'équipe Backend',
      'Architecture pour application mobile',
    ],
    status: 'En cours',
    date: 'Début Nov 2025',
    overview: `MoneyMaster est une application mobile innovante dédiée à l'optimisation de la gestion financière personnelle. Actuellement en phase de développement actif, ce projet vise à offrir des outils d'analyse et de suivi budgétaire avancés.<br/><br/><strong>Mon rôle :</strong> En tant que développeur Backend au sein de l'équipe technique, je suis responsable de l'architecture et de l'implémentation des API REST en PHP. Je gère également la conception et l'optimisation de la base de données MySQL, assurant une communication sécurisée et performante entre le serveur et l'application mobile.`
  }
];

export default projectsData;