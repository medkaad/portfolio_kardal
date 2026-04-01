export const profile = {
  name: 'Mohammed Kardal',
  subtitle: 'PHP · Symfony · Django · React · Vue.js · NestJS',
  description: 'Diplome Master Ingenierie Systemes Information. Expert backend PHP/Symfony/Django/NestJS et frontend React/Vue.js. Experience IBM i AS400 et mainframe.',
  available: true,
  email: 'Kardalm132@gmail.com',
  phone: '07 69 48 31 90',
  linkedin: 'https://www.linkedin.com/in/mohammed-kardal-7748021a9/',
  github: 'https://github.com/medkaad/',
};
export const skills = [
  { category: 'Backend',        items: ['PHP 8', 'Symfony', 'Python', 'Django', 'Django REST', 'NestJS'] },
  { category: 'Frontend',       items: ['React', 'Vue.js', 'JavaScript', 'HTML/CSS', 'Bootstrap'] },
  { category: 'Bases donnees',  items: ['PostgreSQL', 'MySQL', 'DB2', 'DB2 For i'] },
  { category: 'IBM Mainframe',  items: ['IBM i', 'AS400', 'COBOL', 'RPG', 'JCL', 'CICS'] },
  { category: 'DevOps',         items: ['Docker', 'Git', 'Linux', 'Postman', 'Redis', 'Celery'] },
  { category: 'Methodes',       items: ['Agile Scrum', 'API REST', 'JWT', 'UML', 'ML'] },
];
export const experiences = [
  { date: '11/2025 - 02/2026', role: 'Developpeur Backend Django', company: 'Arimayi · Paris',
    tasks: ['Developpement backend avec Django', 'Conception API REST', 'Tests unitaires', 'Environnement Agile'] },
  { date: '04/2023 - 12/2023', role: 'Administrateur IBM i', company: 'Armonie · Paris',
    tasks: ['Administration IBM i production', 'Sauvegarde Flashcopy', 'Continuite service', 'Resolution incidents'] },
  { date: '02/2022 - 08/2022', role: 'Developpeur Full-Stack Symfony & Vue.js', company: 'Norsys Afrique · Maroc',
    tasks: ['Application gestion Symfony Vue.js MySQL', 'Authentification BDD routage', 'Dockerisation', 'Design responsive Bootstrap'] },
];
export const projects = [
  { emoji: '🎓', name: 'Activity Planner SaaS',
    description: 'Application SaaS enseignants maternelle avec generation activites par IA.',
    stack: ['Django REST', 'React', 'PostgreSQL', 'Redis', 'Celery', 'Docker'], github: '' },
  { emoji: '🏪', name: 'EntreIci Marketplace',
    description: 'Plateforme annonces locales, messagerie privee, detection arnaques IA.',
    stack: ['Django REST', 'React', 'Docker', 'Ollama'], github: '' },
  { emoji: '✅', name: 'Task Manager ML',
    description: 'Gestion taches avec JWT et prediction priorite par Machine Learning.',
    stack: ['Django REST', 'Vue.js', 'Machine Learning', 'Docker'], github: '' },
];
export const education = [
  { date: '2020-2022', degree: 'Master Ingenierie Systemes Information', school: 'Universite Cadi Ayyad · Maroc' },
  { date: '2014-2019', degree: 'Licence Mathematiques Informatique',     school: 'Universite Mohammed Ier · Maroc' },
  { date: '2013-2014', degree: 'Bac Scientifique Mathematiques',         school: 'Lycee Laymoun · Maroc' },
];