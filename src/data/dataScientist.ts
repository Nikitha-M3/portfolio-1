import type { WorldData, Section } from '../types';

export const dataScientistSections: Section[] = [
  { id: 'hero', label: 'Command Center', icon: 'Home' },
  { id: 'about', label: 'About Me', icon: 'User' },
  { id: 'skills', label: 'Data Skills', icon: 'Brain' },
  { id: 'technologies', label: 'Technologies', icon: 'Cpu' },
  { id: 'projects', label: 'Projects', icon: 'FolderKanban' },
  { id: 'research', label: 'Research', icon: 'FlaskConical' },
  { id: 'experience', label: 'Experience', icon: 'Briefcase' },
  { id: 'education', label: 'Education', icon: 'GraduationCap' },
  { id: 'certifications', label: 'Certifications', icon: 'Award' },
  { id: 'contact', label: 'Contact', icon: 'Mail' },
];

export const dataScientistData: WorldData = {
  character: {
    id: 'data-scientist',
    name: 'Data Explorer',
    title: 'Data Scientist',
    worldName: 'DATA UNIVERSE',
    subtitle: 'Data Explorer & AI Pioneer',
    skillCategory: 'Data Science & Machine Learning',
    image: '/assets/characters/data-scientist.png',
    color: '#a855f7',
    colorSecondary: '#22d3ee',
    colorAccent: '#39ff14',
    bgColor: '#070012',
    glowClass: 'glow-purple',
    glowBoxClass: 'glow-box-purple',
    fontFamily: 'var(--font-orbitron)',
  },
  heroTagline: 'Exploring Data. Discovering Insights.',
  heroDescription:
    'Navigating the Data Universe — cleaning messy signals, modeling statistical patterns, and turning structured evidence into clear intelligence.',
  aboutText:
    'An analytical Data Scientist with strong foundations in statistics, machine learning, data cleaning, and visual storytelling. Proficient in Python, SQL, Pandas, and NumPy, focused on transforming raw datasets into reproducible workflows and clear, evidence-backed decisions.',
  location: 'Orbital Research Lab // Data Universe',
  skills: [
    { name: 'Python', level: 90, category: 'Programming', description: 'Clean analytical pipelines, modular scripts, and ML workflow automation.' },
    { name: 'SQL', level: 85, category: 'Programming', description: 'Complex joins, CTEs, window functions, and warehouse aggregations.' },
    { name: 'Pandas', level: 88, category: 'Libraries', description: 'Tabular transformations, time-indexed resampling, and feature prep.' },
    { name: 'NumPy', level: 85, category: 'Libraries', description: 'Vectorized numerical computation and matrix algebra operations.' },
    { name: 'Statistics', level: 87, category: 'Core', description: 'Hypothesis testing, distributions, correlation analysis, and variance checks.' },
    { name: 'Data Visualization', level: 90, category: 'Core', description: 'Clear analytical charts, dashboards, and insight-driven narratives.' },
    { name: 'Machine Learning', level: 82, category: 'AI', description: 'Supervised classification, regression, forecasting, and cross-validation.' },
    { name: 'Data Cleaning', level: 92, category: 'Core', description: 'Missing-value strategies, outlier inspection, deduplication, and schema hygiene.' },
  ],
  toolsOrTech: [
    { name: 'Python', category: 'Core Language', proficiency: 90, description: 'Primary scientific computing & machine learning language.', badge: 'CORE' },
    { name: 'SQL', category: 'Query Engine', proficiency: 85, description: 'Structured data extraction, joins, and analytical aggregations.', badge: 'QUERY' },
    { name: 'Pandas', category: 'DataFrames', proficiency: 88, description: 'High-speed tabular wrangling, grouping, and time-series cleaning.', badge: 'WRANGLE' },
    { name: 'NumPy', category: 'Linear Algebra', proficiency: 85, description: 'N-dimensional array operations powering numerical modeling.', badge: 'MATRIX' },
    { name: 'Scikit-learn', category: 'ML Toolkit', proficiency: 82, description: 'Model pipelines, preprocessing transformers, and evaluation metrics.', badge: 'MODEL' },
    { name: 'Matplotlib & Plotly', category: 'Visualization', proficiency: 90, description: 'Interactive exploratory graphs and presentation-ready visuals.', badge: 'VISUAL' },
    { name: 'Prophet', category: 'Forecasting', proficiency: 80, description: 'Additive seasonal trend decomposition and time-series modeling.', badge: 'SERIES' },
    { name: 'NLTK & TensorFlow', category: 'NLP & Deep Learning', proficiency: 78, description: 'Tokenization pipelines and neural text classification models.', badge: 'NEURAL' },
  ],
  projects: [
    {
      id: 'ds-p1',
      title: 'Customer Churn Prediction',
      description:
        'Built a supervised machine learning workflow to analyze telecom customer behavior patterns, engineer behavioral features, and identify churn risk factors.',
      technologies: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
      features: [
        'Exploratory data analysis & missing-value profiling',
        'Domain-driven feature engineering with Pandas',
        'Baseline & tree-based model comparison pipeline',
        'Visual feature-importance inspection dashboard',
      ],
      githubUrl: '#',
      missionLevel: 1,
      status: 'completed',
      roleImpact: 'End-to-end classification & EDA pipeline',
    },
    {
      id: 'ds-p2',
      title: 'Sales Forecasting System',
      description:
        'Developed a time-series forecasting workflow for retail demand planning using historical SQL extracts, seasonal decomposition, and trend evaluation.',
      technologies: ['Python', 'Prophet', 'SQL', 'Plotly'],
      features: [
        'SQL historical extraction & data cleaning pipeline',
        'Trend and seasonal component decomposition',
        'Out-of-sample forecast horizon evaluation',
        'Interactive Plotly trend explorer',
      ],
      githubUrl: '#',
      missionLevel: 2,
      status: 'completed',
      roleImpact: 'Reproducible seasonal trend & forecast pipeline',
    },
    {
      id: 'ds-p3',
      title: 'Sentiment Analysis Engine',
      description:
        'Created an NLP text preprocessing and classification pipeline to categorize sentiment polarity from structured product review datasets.',
      technologies: ['Python', 'NLTK', 'TensorFlow', 'Flask'],
      features: [
        'Tokenization, stopword filtering & normalization pipeline',
        'Supervised neural sentiment classifier',
        'Lightweight Flask inference API endpoint',
        'Batch review sentiment distribution breakdown',
      ],
      githubUrl: '#',
      missionLevel: 3,
      status: 'completed',
      roleImpact: 'Modular NLP preprocessing & inference service',
    },
  ],
  experience: [
    {
      id: 'ds-e1',
      role: 'Data Scientist',
      company: 'Analytics Corp',
      period: '2022 – Present',
      description:
        'Designing predictive modeling pipelines, statistical analyses, and automated analytical workflows for business teams.',
      achievements: [
        'Built reproducible Python & SQL modeling workflows for operational teams',
        'Automated recurring analytical reporting pipelines',
        'Designed executive KPI dashboards translating complex models clearly',
      ],
    },
    {
      id: 'ds-e2',
      role: 'Junior Data Analyst',
      company: 'Data Insights Ltd',
      period: '2020 – 2022',
      description:
        'Performed exploratory data analysis, SQL extraction, data cleaning, and interactive visualization.',
      achievements: [
        'Cleaned and analyzed large multi-table SQL customer datasets',
        'Built interactive visualization dashboards for stakeholder reviews',
        'Standardized data validation checks prior to downstream modeling',
      ],
    },
  ],
  education: [
    {
      id: 'ds-ed1',
      degree: 'Master of Science in Data Science',
      institution: 'University of Analytics',
      period: '2018 – 2020',
      description: 'Focused on machine learning theory, applied statistics, and data visualization.',
    },
    {
      id: 'ds-ed2',
      degree: 'Bachelor of Science in Mathematics',
      institution: 'Science University',
      period: '2014 – 2018',
      description: 'Strong foundation in probability, statistics, calculus, and linear algebra.',
    },
  ],
  certifications: [
    {
      id: 'ds-c1',
      name: 'Google Data Analytics Professional Certificate',
      issuer: 'Google',
      date: '2021',
    },
    {
      id: 'ds-c2',
      name: 'IBM Data Science Professional Certificate',
      issuer: 'IBM',
      date: '2022',
    },
    {
      id: 'ds-c3',
      name: 'TensorFlow Developer Certificate',
      issuer: 'Google',
      date: '2023',
    },
  ],
  contactEmail: 'scientist@example.com',
  contactLinks: [
    { label: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
    { label: 'GitHub', url: 'https://github.com', icon: 'Github' },
    { label: 'Kaggle', url: 'https://kaggle.com', icon: 'BarChart3' },
  ],
};
