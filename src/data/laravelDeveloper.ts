import type { WorldData, Section } from '../types';

export const laravelDeveloperSections: Section[] = [
  { id: 'hero', label: 'Castle Gate', icon: 'Home' },
  { id: 'about', label: 'About Me', icon: 'User' },
  { id: 'skills', label: 'Abilities', icon: 'Sword' },
  { id: 'technologies', label: 'Technologies', icon: 'Box' },
  { id: 'projects', label: 'Kingdoms', icon: 'Castle' },
  { id: 'experience', label: 'Experience', icon: 'Scroll' },
  { id: 'education', label: 'Education', icon: 'GraduationCap' },
  { id: 'certifications', label: 'Certificates', icon: 'Award' },
  { id: 'contact', label: 'Contact', icon: 'Mail' },
];

export const laravelDeveloperData: WorldData = {
  character: {
    id: 'laravel-developer',
    name: 'Kingdom Architect',
    title: 'Laravel Developer',
    worldName: 'CODE KINGDOM',
    subtitle: 'Code Architect & Kingdom Builder',
    skillCategory: 'Full-Stack PHP & Laravel',
    image: '/assets/characters/laravel-developer.png',
    color: '#ff6b35',
    colorSecondary: '#8b1a1a',
    colorAccent: '#ffd700',
    bgColor: '#1a0707',
    glowClass: 'glow-orange',
    glowBoxClass: 'glow-box-orange',
    fontFamily: 'var(--font-retro)',
  },
  heroTagline: 'Building Kingdoms. One Route at a Time.',
  heroDescription:
    'A seasoned Laravel craftsman constructing scalable digital realms, relational fortresses, and artisan APIs across the Code Kingdom.',
  aboutText:
    'A passionate Laravel Developer with expertise in building scalable, maintainable web applications. Proficient in PHP, MySQL, REST APIs, and responsive front-end craftsmanship. Experienced in creating e-commerce platforms, content management systems, and robust back-end architectures following MVC best practices.',
  location: 'Royal Code Citadel // Full-Stack Realm',
  skills: [
    { name: 'PHP', level: 90, category: 'Backend', description: 'Object-oriented PHP 8+, Composer ecosystem, and clean MVC design.' },
    { name: 'Laravel', level: 92, category: 'Backend', description: 'Eloquent ORM, Blade templates, queues, middleware, and Artisan tooling.' },
    { name: 'MySQL', level: 85, category: 'Database', description: 'Normalized schema design, indexing, migrations, and query tuning.' },
    { name: 'HTML', level: 88, category: 'Frontend', description: 'Semantic markup and accessible component structure.' },
    { name: 'CSS', level: 85, category: 'Frontend', description: 'Responsive layouts, Flexbox/Grid systems, and polished UI styling.' },
    { name: 'JavaScript', level: 82, category: 'Frontend', description: 'Interactive DOM logic, async fetch flows, and modern ES6+ patterns.' },
    { name: 'Bootstrap', level: 80, category: 'Frontend', description: 'Rapid responsive dashboards and clean admin grid interfaces.' },
    { name: 'REST APIs', level: 87, category: 'Backend', description: 'Token-authenticated JSON endpoints, validation, and resource transformers.' },
    { name: 'Git & GitHub', level: 83, category: 'Tools', description: 'Feature branching, pull request reviews, and clean release history.' },
  ],
  toolsOrTech: [
    { name: 'Laravel 11', category: 'Framework', proficiency: 92, description: 'Primary full-stack PHP framework for rapid enterprise realms.', badge: 'CROWN' },
    { name: 'PHP 8.x', category: 'Language', proficiency: 90, description: 'Typed modern PHP power driving server-side kingdom logic.', badge: 'CORE' },
    { name: 'MySQL', category: 'Database', proficiency: 85, description: 'Structured relational treasury with migrations & optimized joins.', badge: 'VAULT' },
    { name: 'REST APIs', category: 'Architecture', proficiency: 87, description: 'Sanctum-secured API bridges connecting web & mobile clients.', badge: 'BRIDGE' },
    { name: 'HTML5 & CSS3', category: 'Frontend', proficiency: 88, description: 'Pixel-crisp visual walls and accessible responsive interfaces.', badge: 'CRAFT' },
    { name: 'JavaScript', category: 'Frontend', proficiency: 82, description: 'Dynamic client interactivity and asynchronous kingdom events.', badge: 'SPARK' },
    { name: 'Bootstrap', category: 'UI Kit', proficiency: 80, description: 'Battle-tested responsive UI components for admin portals.', badge: 'SHIELD' },
    { name: 'Git & GitHub', category: 'Version Control', proficiency: 83, description: 'Collaborative spellbook tracking every commit across branches.', badge: 'SCROLL' },
  ],
  projects: [
    {
      id: 'ld-p1',
      title: 'Royal Marketplace',
      description:
        'A full-featured e-commerce kingdom built with Laravel, featuring product catalog management, shopping cart engine, Stripe checkout integration, and an analytics-ready merchant admin dashboard.',
      technologies: ['Laravel', 'MySQL', 'Bootstrap', 'REST APIs', 'JavaScript'],
      features: [
        'Role-based customer & merchant authentication',
        'Searchable product catalog with category & price filters',
        'Persistent shopping cart & multi-step checkout flow',
        'Merchant admin dashboard with order fulfillment controls',
        'Automated email receipts & inventory updates',
      ],
      screenshots: [
        {
          title: 'Merchant Command Dashboard',
          caption: 'Order management, live inventory alerts, and category KPIs built with Laravel + Bootstrap.',
          themeColor: '#ff6b35',
          accentColor: '#ffd700',
          highlights: ['Catalog Grid', 'Order Pipeline', 'Role Access'],
        },
        {
          title: 'Storefront & Checkout Gate',
          caption: 'Responsive storefront with instant cart drawer and verified payment handoff.',
          themeColor: '#8b1a1a',
          accentColor: '#ff6b35',
          highlights: ['Filter Drawer', 'Cart State', 'Checkout Flow'],
        },
      ],
      liveUrl: '#',
      githubUrl: '#',
      missionLevel: 1,
      status: 'completed',
      roleImpact: 'End-to-end Laravel storefront + merchant admin portal',
    },
    {
      id: 'ld-p2',
      title: 'Kingdom CMS',
      description:
        'A modular content management kingdom for publishing articles, custom landing pages, and media assets with fine-grained role permissions and SEO metadata controls.',
      technologies: ['Laravel', 'PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      features: [
        'Modular page & block content editor',
        'SEO metadata, slugs, and OpenGraph controls',
        'Centralized media library with image previews',
        'Role-based access control (Admin / Editor / Author)',
        'Clean Blade templates with cached partial views',
      ],
      screenshots: [
        {
          title: 'Editorial Block Studio',
          caption: 'Structured content editor with live SEO checklist and revision history.',
          themeColor: '#b91c1c',
          accentColor: '#ffd700',
          highlights: ['Page Builder', 'SEO Inspector', 'Draft Preview'],
        },
        {
          title: 'Media Vault & Roles',
          caption: 'Organized asset vault and fine-grained permission matrix.',
          themeColor: '#7c1d26',
          accentColor: '#ff6b35',
          highlights: ['Asset Tags', 'RBAC Matrix', 'Audit Log'],
        },
      ],
      liveUrl: '#',
      githubUrl: '#',
      missionLevel: 2,
      status: 'completed',
      roleImpact: 'Modular CMS powering multi-author publishing workflows',
    },
    {
      id: 'ld-p3',
      title: 'Quest Tracker API',
      description:
        'A clean RESTful Laravel API powering collaborative project boards, milestone tracking, team assignments, and webhook-driven status notifications.',
      technologies: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Git & GitHub'],
      features: [
        'Versioned RESTful API endpoints with JSON Resource formatting',
        'Sanctum token auth & request rate limiting',
        'Task prioritization, comments, and team assignment routes',
        'Queue-backed notification dispatchers',
        'Structured OpenAPI / Swagger endpoint documentation',
      ],
      screenshots: [
        {
          title: 'API Route Map & Auth',
          caption: 'Versioned /api/v1 endpoints protected by Sanctum tokens and FormRequests.',
          themeColor: '#d97706',
          accentColor: '#ffd700',
          highlights: ['Sanctum Auth', 'FormRequests', 'JSON Resources'],
        },
        {
          title: 'Quest Board Payload View',
          caption: 'Structured task & milestone payloads ready for web and mobile clients.',
          themeColor: '#8b1a1a',
          accentColor: '#ff6b35',
          highlights: ['Rate Limiting', 'Queue Jobs', 'Swagger Docs'],
        },
      ],
      liveUrl: '#',
      githubUrl: '#',
      missionLevel: 3,
      status: 'completed',
      roleImpact: 'RESTful backend architecture with documented endpoints',
    },
  ],
  experience: [
    {
      id: 'ld-e1',
      role: 'Laravel Developer',
      company: 'Web Craft Studios',
      period: '2021 – Present',
      description:
        'Architecting and maintaining production web applications and RESTful backends using Laravel, PHP, and MySQL.',
      achievements: [
        'Delivered production Laravel web apps and custom client portals',
        'Optimized Eloquent queries and caching layers for snappy response times',
        'Established Git pull-request workflows and automated deployment checks',
      ],
    },
    {
      id: 'ld-e2',
      role: 'Junior Web Developer',
      company: 'StartUp Hub',
      period: '2019 – 2021',
      description:
        'Full-stack web development using PHP, Laravel, MySQL, Bootstrap, and JavaScript.',
      achievements: [
        'Built RESTful APIs consumed by web and mobile frontends',
        'Refactored legacy procedural PHP modules into clean Laravel MVC',
        'Crafted responsive Bootstrap & CSS interfaces across client projects',
      ],
    },
  ],
  education: [
    {
      id: 'ld-ed1',
      degree: 'Bachelor of Science in Information Technology',
      institution: 'Institute of Technology',
      period: '2015 – 2019',
      description: 'Focused on web engineering, relational databases, and software architecture.',
    },
  ],
  certifications: [
    {
      id: 'ld-c1',
      name: 'Laravel Certified Developer',
      issuer: 'Laravel',
      date: '2022',
    },
    {
      id: 'ld-c2',
      name: 'PHP Professional Certification',
      issuer: 'Zend',
      date: '2021',
    },
    {
      id: 'ld-c3',
      name: 'MySQL Developer Certificate',
      issuer: 'Oracle',
      date: '2023',
    },
  ],
  contactEmail: 'developer@example.com',
  contactLinks: [
    { label: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
    { label: 'GitHub', url: 'https://github.com', icon: 'Github' },
    { label: 'Portfolio', url: '#', icon: 'Globe' },
  ],
};
