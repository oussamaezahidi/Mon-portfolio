import project1 from '../images/OussMeteo.png';
import project2 from '../images/edudev.jpg'; // Logo for EduDev
import project3 from '../images/monemaster.jpeg'; // For MoneyMaster

const projectsData = [
  {
    id: 1,
    title: 'EduDev',
    description: 'Plateforme de gestion des cours et des ressources pédagogiques réalisée comme Projet de Fin d’Études.',
    category: 'web',
    technologies: ['Laravel', 'React', 'MySQL', 'REST API', 'JWT', 'Git'],
    image: project2,
    github: 'https://github.com/ezahidioussama/edudev.git',
    features: [
      'Conception d’une API REST avec Laravel et d’une interface utilisateur avec React',
      'Authentification sécurisée avec des rôles administrateur, formateur et stagiaire',
      'Gestion des cours, modules, utilisateurs et documents pédagogiques',
      'Intégration d’un visualiseur PDF et d’un tableau de bord dynamique'
    ],
    context: 'Projet de Fin d’Études',
    overview: `Développement d’une plateforme web de gestion des ressources pédagogiques. Le backend expose une <strong>API REST développée avec Laravel</strong>, consommée par une interface réalisée avec <strong>React</strong>. Le projet comprend une authentification sécurisée avec gestion des rôles, la gestion des cours, modules, utilisateurs et documents, un visualiseur PDF et un tableau de bord dynamique.`
  },
  {
    id: 2,
    title: 'MoneyMaster',
    description: 'Application mobile de gestion financière développée en groupe avec Flutter et une API backend en PHP.',
    category: 'mobile',
    technologies: ['Flutter', 'PHP', 'MySQL', 'REST API', 'Git'],
    image: project3,
    github: 'https://github.com/dryofficer21/MoneyMaster',
    features: [
      'Développement du frontend mobile avec Flutter et intégration des interfaces utilisateur',
      'Consommation de l’API backend développée en PHP',
      'Gestion des revenus, dépenses et catégories financières avec affichage de statistiques',
      'Répartition des tâches et collaboration avec Git en équipe'
    ],
    context: 'Projet en groupe',
    overview: `Participation au développement d’une application mobile de gestion financière. Mon rôle a porté sur le <strong>frontend Flutter</strong>, l’intégration des interfaces et la consommation de l’<strong>API backend en PHP</strong>. L’application gère les revenus, les dépenses et les catégories financières, avec affichage de statistiques. Le travail a été réalisé en équipe avec une répartition des tâches et Git pour la collaboration.`
  },
  {
    id: 3,
    title: 'OussMeteo',
    description: 'Application météo intuitive développée avec React, offrant des prévisions en temps réel via l\'intégration d\'API externes.',
    category: 'web',
    technologies: ['React', 'React Router', 'Fetch API', 'OpenWeatherMap API', 'CSS3', 'JavaScript'],
    image: project1,
    github: 'https://github.com/oussamaezahidi/react-weather-app',
    features: [
      'Recherche météo instantanée par nom de ville dans le monde entier',
      'Données climatiques complètes (température, humidité, vent, prévisions)',
      'Interface dynamique qui s\'adapte aux conditions météo actuelles',
      'Navigation fluide entre les vues détaillées'
    ],
    status: 'Complété',
    date: '2026',
    overview: `OussMeteo est une application météo interactive et réactive conçue pour fournir des informations climatiques instantanées. Ce projet m'a permis de consolider mes compétences en intégration d'APIs tierces et en gestion d'états asynchrones en React.<br/><br/>L'interface est moderne et épurée, mettant l'accent sur l'expérience utilisateur et la clarté des informations fournies, avec des animations légères pour illustrer les différentes conditions météo.`,
    challenges: {
      encountered: [
        'Gestion des erreurs d\'API pour les villes non trouvées ou requêtes échouées',
        'Changement de style dynamique du background selon le climat de la ville'
      ],
      solved: [
        'Mise en place d\'une validation stricte et blocs try/catch avec messages conviviaux pour l\'utilisateur',
        'Liaison dynamique des classes CSS aux variables d\'état représentant le code météo de l\'API'
      ]
    },
    codeSnippet: `// React: Récupération des données météo avec fetch
const getWeather = async (city) => {
  try {
    const response = await fetch(\`\${api.base}weather?q=\${city}&units=metric&APPID=\${api.key}\`);
    if (!response.ok) throw new Error('Ville non trouvée');
    const data = await response.json();
    setWeather(data);
  } catch (err) {
    setError(err.message);
  }
};`
  }
];

export default projectsData;