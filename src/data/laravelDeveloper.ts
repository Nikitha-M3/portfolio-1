import type { WorldData, Section } from '../types';

export const laravelDeveloperSections: Section[] = [
  { id: 'hero', label: 'Overview', icon: 'Home' },
  { id: 'about', label: 'About', icon: 'User' },
  { id: 'skills', label: 'Skills', icon: 'Sword' },
  { id: 'technologies', label: 'Stack', icon: 'Box' },
  { id: 'projects', label: 'Projects', icon: 'Castle' },
  { id: 'experience', label: 'Experience', icon: 'Scroll' },
  { id: 'education', label: 'Education', icon: 'GraduationCap' },
  { id: 'certifications', label: 'Certifications', icon: 'Award' },
  { id: 'contact', label: 'Contact', icon: 'Mail' },
];

export const laravelDeveloperData: WorldData = {
  character: {
    id: 'laravel-developer',
    name: 'Laravel Developer',
    title: 'Full-Stack PHP & Backend Architect',
    worldName: 'Full-Stack Laravel',
    subtitle: 'Scalable Web Applications & Clean APIs',
    skillCategory: 'PHP, Laravel & Relational Systems',
    image: '/assets/characters/laravel-developer.png',
    color: '#f43f5e',
    colorSecondary: '#e11d48',
    colorAccent: '#fda4af',
    bgColor: '#09090b',
    glowClass: '',
    glowBoxClass: '',
    fontFamily: 'var(--font-display)',
  },
  heroTagline: 'Architecting clean, scalable full-stack web applications.',
  heroDescription:
    'Full-stack developer crafting maintainable Laravel backends, optimized MySQL schemas, secure REST APIs, and responsive user interfaces.',
  aboutText:
    'A passionate Laravel Developer with expertise in building scalable, maintainable web applications. Proficient in PHP, MySQL, REST APIs, and responsive front-end craftsmanship. Experienced in creating e-commerce platforms, content management systems, and robust back-end architectures following MVC best practices.',
  location: 'Full-Stack Engineering · Remote',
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
    { name: 'Laravel 11', category: 'Framework', proficiency: 92, description: 'Primary full-stack PHP framework for modular web applications.', badge: 'Framework' },
    { name: 'PHP 8.x', category: 'Language', proficiency: 90, description: 'Typed modern PHP driving server-side domain logic.', badge: 'Core' },
    { name: 'MySQL', category: 'Database', proficiency: 85, description: 'Structured relational storage with migrations and optimized indexing.', badge: 'Database' },
    { name: 'REST APIs', category: 'Architecture', proficiency: 87, description: 'Sanctum-secured API layers connecting web and mobile clients.', badge: 'API' },
    { name: 'HTML5 & CSS3', category: 'Frontend', proficiency: 88, description: 'Accessible semantic interfaces and responsive layout systems.', badge: 'Frontend' },
    { name: 'JavaScript', category: 'Frontend', proficiency: 82, description: 'Client-side interactivity and asynchronous state flows.', badge: 'Frontend' },
    { name: 'Bootstrap', category: 'UI System', proficiency: 80, description: 'Responsive UI component grids for dashboards and portals.', badge: 'UI' },
    { name: 'Git & GitHub', category: 'Workflow', proficiency: 83, description: 'Collaborative version control, code review, and CI workflows.', badge: 'DevOps' },
  ],
  projects: [
    {
      id: 'ld-p1',
      title: 'Royal Marketplace',
      description:
        'A full-featured e-commerce platform built with Laravel, featuring product catalog management, shopping cart engine, Stripe checkout integration, and an analytics-ready merchant admin dashboard.',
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
          themeColor: '#f43f5e',
          accentColor: '#fda4af',
          highlights: ['Catalog Grid', 'Order Pipeline', 'Role Access'],
        },
        {
          title: 'Storefront & Checkout Flow',
          caption: 'Responsive storefront with instant cart drawer and verified payment handoff.',
          themeColor: '#ea580c',
          accentColor: '#f43f5e',
          highlights: ['Filter Drawer', 'Cart State', 'Checkout Flow'],
        },
      ],
      missionLevel: 1,
      status: 'completed',
      roleImpact: 'End-to-end Laravel storefront + merchant admin portal',
    },
    {
      id: 'ld-p2',
      title: 'Modular Editorial CMS',
      description:
        'A modular content management system for publishing articles, custom landing pages, and media assets with fine-grained role permissions and SEO metadata controls.',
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
          themeColor: '#e11d48',
          accentColor: '#fda4af',
          highlights: ['Page Builder', 'SEO Inspector', 'Draft Preview'],
        },
        {
          title: 'Media Library & RBAC',
          caption: 'Organized asset management and fine-grained permission matrix.',
          themeColor: '#ea580c',
          accentColor: '#f43f5e',
          highlights: ['Asset Tags', 'RBAC Matrix', 'Audit Log'],
        },
      ],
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
          themeColor: '#f59e0b',
          accentColor: '#fcd34d',
          highlights: ['Sanctum Auth', 'FormRequests', 'JSON Resources'],
        },
        {
          title: 'Board Payload Schema',
          caption: 'Structured task & milestone payloads ready for web and mobile clients.',
          themeColor: '#ea580c',
          accentColor: '#f43f5e',
          highlights: ['Rate Limiting', 'Queue Jobs', 'Swagger Docs'],
        },
      ],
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
  ],
};
