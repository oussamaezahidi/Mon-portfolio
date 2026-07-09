import project1 from '../images/OussMeteo.png';
import project2 from '../images/edudev.jpg'; // Logo for EduDev
import project3 from '../images/monemaster.jpeg'; // For MoneyMaster

const projectsData = [
  {
    id: 1,
    title: 'EduDev',
    description: 'Plateforme web de gestion des ressources pédagogiques sécurisée développée en Laravel et React pour mon Projet de Fin d’Études.',
    category: 'web',
    technologies: ['Laravel', 'React', 'MySQL', 'REST API', 'JWT', 'Git', 'CSS3'],
    image: project2,
    github: 'https://github.com/ezahidioussama/edudev.git',
    features: [
      'Authentification sécurisée avec JWT & gestion des rôles (Admin, Formateur, Stagiaire)',
      'Gestion complète des cours, modules, utilisateurs et documents pédagogiques',
      'Visualiseur PDF intégré pour consulter les cours en ligne',
      'Tableau de bord dynamique avec statistiques en temps réel'
    ],
    status: 'Complété',
    date: '2026',
    overview: `EduDev est une plateforme web moderne et performante de gestion des ressources pédagogiques, réalisée en tant que <strong>Projet de Fin d'Études</strong> à la CMC Casablanca-Settat. L'application résout les problèmes de distribution de contenu pédagogique en offrant un espace structuré pour les formateurs et les stagiaires.<br/><br/>L'architecture est entièrement découplée : un backend robuste sous forme d'<strong>API REST avec Laravel</strong> gérant la logique métier, la sécurité et la base de données MySQL, et un frontend réactif développé en <strong>React</strong> offrant une interface fluide et interactive pour les utilisateurs. JWT est utilisé pour sécuriser les requêtes entre le client et le serveur.`,
    challenges: {
      encountered: [
        'Sécurisation des routes et gestion des permissions selon les rôles (RBAC)',
        'Intégration d\'un visualiseur PDF performant sans ralentir l\'interface',
        'Consommation fluide des APIs Laravel paginées côté React'
      ],
      solved: [
        'Mise en place de middlewares personnalisés sous Laravel et de routeurs protégés côté React',
        'Utilisation de bibliothèques optimisées et lazy loading pour le chargement des fichiers PDF',
        'Implémentation de contrôles d\'état globaux avec React Context et d\'un système de cache basique'
      ]
    },
    codeSnippet: `// Exemple de route sécurisée dans Laravel (api.php)
Route::group(['middleware' => ['auth:api']], function () {
    Route::get('/courses', [CourseController::class, 'index']);
    Route::post('/courses', [CourseController::class, 'store'])->middleware('role:formateur,admin');
    Route::put('/courses/{id}', [CourseController::class, 'update'])->middleware('role:formateur,admin');
});`
  },
  {
    id: 2,
    title: 'MoneyMaster',
    description: 'Application mobile de gestion financière personnelle multiplateforme avec frontend Flutter et backend API REST en PHP.',
    category: 'mobile',
    technologies: ['Flutter', 'PHP', 'MySQL', 'REST API', 'Git', 'Dart'],
    image: project3,
    github: 'https://github.com/dryofficer21/MoneyMaster',
    features: [
      'Suivi en temps réel des revenus et des dépenses par catégories',
      'Visualisation des statistiques financières avec graphiques interactifs',
      'Architecture API REST performante développée en PHP pour la persistance des données',
      'Collaboration d\'équipe structurée via Git'
    ],
    status: 'En cours',
    date: 'Nov 2025 - Présent',
    overview: `MoneyMaster est une solution mobile moderne et intuitive conçue pour aider les utilisateurs à optimiser et suivre leur budget personnel. Ce projet a été développé en équipe, me permettant de collaborer activement sur l'intégration et l'architecture globale.<br/><br/><strong>Mon rôle :</strong> J'ai principalement travaillé sur le développement de l'interface utilisateur en <strong>Flutter / Dart</strong>, ainsi que sur l'intégration et la consommation de l'<strong>API backend en PHP</strong>. J'ai également participé à la conception de la base de données MySQL et à l'optimisation des requêtes pour garantir des temps de réponse rapides sur mobile.`,
    challenges: {
      encountered: [
        'Synchronisation en temps réel des données locales avec l\'API distante',
        'Conception de graphiques statistiques animés et réactifs sur mobile',
        'Résolution des conflits de code lors des fusions Git en équipe'
      ],
      solved: [
        'Mise en place d\'un State Management solide avec Flutter et requêtes HTTP asynchrones',
        'Utilisation de packages graphiques performants optimisés pour le moteur de rendu de Flutter',
        'Mise en place d\'une politique de branche stricte (Git Flow) et réunions de synchronisation quotidiennes'
      ]
    },
    codeSnippet: `// Flutter: Service d'appel API pour récupérer les transactions
Future<List<Transaction>> fetchTransactions() async {
  final response = await http.get(Uri.parse('$baseUrl/transactions.php'), headers: {
    'Authorization': 'Bearer $token',
  });
  if (response.statusCode == 200) {
    List jsonResponse = json.decode(response.body);
    return jsonResponse.map((data) => Transaction.fromJson(data)).toList();
  } else {
    throw Exception('Failed to load transactions');
  }
}`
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