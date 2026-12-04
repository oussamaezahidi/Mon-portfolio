import project1 from '../images/OussMeteo.png';
import project2 from '../images/edudev.jpg'; // Logo for EduDev
import project3 from '../images/monemaster.jpeg'; // For MoneyMaster

const projectsData = [
  {
    id: 1,
    title: 'EduDev',
    description: 'EduDev — Plateforme web de gestion des cours.',
    category: 'web',
    technologies: ['Laravel', 'React', 'MySQL', 'REST API', 'JWT', 'Git'],
    image: project2,
    github: 'https://github.com/ezahidioussama/edudev.git',
    role: 'Développement Full Stack',
    features: [
      'Conception d’une architecture API REST avec Laravel et développement de l’interface avec React',
      'Authentification sécurisée avec JWT et gestion des rôles administrateur, formateur et stagiaire',
      'Gestion des cours, modules, utilisateurs et documents pédagogiques',
      'Intégration d’un visualiseur PDF et d’un tableau de bord dynamique'
    ],
    context: 'Projet de fin d’études',
    overview: `Projet de fin d’études : développement d’une plateforme web de gestion des ressources pédagogiques. Le travail couvre l’architecture <strong>API REST avec Laravel</strong> et l’interface <strong>React</strong>, l’authentification JWT avec gestion des rôles, la gestion des cours, modules, utilisateurs et documents, ainsi que l’intégration d’un visualiseur PDF et d’un tableau de bord dynamique.`
  },
  {
    id: 2,
    title: 'MoneyMaster',
    description: 'MoneyMaster — Application mobile de gestion financière.',
    category: 'mobile',
    technologies: ['Flutter', 'PHP', 'MySQL', 'REST API', 'Git'],
    image: project3,
    github: 'https://github.com/dryofficer21/MoneyMaster',
    role: 'Développement frontend mobile',
    features: [
      'Développement de l’application mobile avec Flutter et intégration des interfaces utilisateur',
      'Consommation de l’API REST développée en PHP pour la gestion des données',
      'Gestion des revenus, dépenses et catégories financières avec affichage de statistiques',
      'Répartition des tâches et collaboration avec Git en équipe'
    ],
    context: 'Projet en équipe',
    overview: `Projet en équipe : participation au développement d’une application mobile de gestion financière. Mon rôle est le <strong>développement frontend mobile</strong> avec <strong>Flutter</strong>, l’intégration des interfaces et la consommation de l’<strong>API REST en PHP</strong>. L’application gère les revenus, les dépenses et les catégories financières avec affichage de statistiques. Les tâches sont réparties dans l’équipe et la collaboration se fait avec Git.`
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