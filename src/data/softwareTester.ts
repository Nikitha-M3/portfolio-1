import type { WorldData, Section } from '../types';

export const softwareTesterSections: Section[] = [
  { id: 'hero', label: 'Home Base', icon: 'Home' },
  { id: 'about', label: 'About Me', icon: 'User' },
  { id: 'skills', label: 'QA Skills', icon: 'Shield' },
  { id: 'tools', label: 'Testing Tools', icon: 'Wrench' },
  { id: 'projects', label: 'Missions', icon: 'Target' },
  { id: 'experience', label: 'Experience', icon: 'Briefcase' },
  { id: 'education', label: 'Education', icon: 'GraduationCap' },
  { id: 'certifications', label: 'Certifications', icon: 'Award' },
  { id: 'contact', label: 'Contact', icon: 'Mail' },
];

export const softwareTesterData: WorldData = {
  character: {
    id: 'software-tester',
    name: 'Cyber Guardian',
    title: 'Software Tester',
    worldName: 'CYBER TESTING WORLD',
    subtitle: 'Bug Hunter & Quality Guardian',
    skillCategory: 'Quality Assurance & Testing',
    image: '/assets/characters/software-tester.png',
    color: '#00f0ff',
    colorSecondary: '#0a84ff',
    colorAccent: '#ff007f',
    bgColor: '#050a14',
    glowClass: 'glow-cyan',
    glowBoxClass: 'glow-box-cyan',
    fontFamily: 'var(--font-orbitron)',
  },
  heroTagline: 'Defending Code. Destroying Bugs.',
  heroDescription:
    'Elite QA specialist navigating the digital frontier, validating every endpoint, and neutralizing critical defects across the cyber grid.',
  aboutText:
    'A dedicated Software Tester with a passion for quality assurance and a keen eye for detail. Experienced in manual and automated testing methodologies, committed to delivering reliable, defect-free software. Skilled in identifying edge cases, creating comprehensive test strategies, and collaborating closely with engineering teams across the full SDLC and STLC.',
  location: 'Cyber Grid Sector 01 // Remote Ready',
  skills: [
    { name: 'Manual Testing', level: 92, category: 'Core', description: 'Exploratory, ad-hoc, smoke, and sanity validation across user journeys.' },
    { name: 'Test Case Design', level: 88, category: 'Core', description: 'Boundary value analysis, equivalence partitioning, and traceability matrices.' },
    { name: 'Bug Reporting', level: 95, category: 'Core', description: 'Clear reproduction steps, severity triage, network logs, and root-cause evidence.' },
    { name: 'Functional Testing', level: 90, category: 'Testing', description: 'End-to-end verification of business logic, UI states, and workflows.' },
    { name: 'Regression Testing', level: 87, category: 'Testing', description: 'Targeted and full-suite regression cycles guarding production releases.' },
    { name: 'API Testing', level: 84, category: 'Testing', description: 'REST payload validation, status codes, auth headers, and schema assertions.' },
    { name: 'SDLC', level: 86, category: 'Process', description: 'Continuous quality integration across agile planning, dev, and release gates.' },
    { name: 'STLC', level: 89, category: 'Process', description: 'Requirement analysis, test planning, environment setup, execution, and closure.' },
  ],
  toolsOrTech: [
    { name: 'Selenium', category: 'Automation', proficiency: 85, description: 'Cross-browser UI regression automation and element locator validation.', badge: 'AUTO-BOT' },
    { name: 'JIRA', category: 'Defect Tracking', proficiency: 94, description: 'Bug lifecycle orchestration, sprint triage boards, and severity workflows.', badge: 'TRACKER' },
    { name: 'Postman', category: 'API Suite', proficiency: 90, description: 'Collection runners, environment variables, and automated API assertions.', badge: 'NET-PROBE' },
    { name: 'TestRail', category: 'Test Mgmt', proficiency: 88, description: 'Structured test suites, milestone tracking, and coverage reporting.', badge: 'COMMAND' },
    { name: 'Burp Suite', category: 'Security QA', proficiency: 80, description: 'HTTP traffic interception and input sanitization vulnerability scans.', badge: 'SEC-SHIELD' },
    { name: 'OWASP ZAP', category: 'Security QA', proficiency: 78, description: 'Automated baseline security audits for web endpoints and headers.', badge: 'SCANNER' },
    { name: 'Appium', category: 'Mobile QA', proficiency: 82, description: 'Cross-device functional testing on Android and iOS viewports.', badge: 'MOBILE' },
    { name: 'Jenkins', category: 'CI/CD QA', proficiency: 81, description: 'Scheduled regression triggers and build verification pipelines.', badge: 'PIPELINE' },
  ],
  projects: [
    {
      id: 'st-p1',
      title: 'E-Commerce Platform QA',
      description:
        'Comprehensive quality assurance mission for a large-scale e-commerce platform. Authored 500+ test cases covering checkout flows, payment integration, cart edge cases, and inventory synchronization.',
      technologies: ['Selenium', 'JIRA', 'TestRail', 'Postman'],
      features: [
        'End-to-end checkout & payment gateway verification',
        'Cross-browser & responsive viewport validation',
        'Structured regression suite execution per release',
        'Detailed defect triage & severity tracking in JIRA',
      ],
      missionLevel: 1,
      status: 'completed',
      roleImpact: '500+ structured test cases authored & executed',
    },
    {
      id: 'st-p2',
      title: 'Banking App Security Testing',
      description:
        'Security-focused validation mission for a mobile banking application. Inspected API endpoints, session handling, and payload integrity to safeguard sensitive transactions.',
      technologies: ['Burp Suite', 'OWASP ZAP', 'Charles Proxy', 'Appium'],
      features: [
        'HTTP/HTTPS request tampering & auth token verification',
        'Mobile session timeout & encryption checks',
        'API boundary & error handling inspection',
        'Compliance & audit readiness reporting',
      ],
      missionLevel: 2,
      status: 'completed',
      roleImpact: 'Full OWASP mobile & API threat checklist verified',
    },
    {
      id: 'st-p3',
      title: 'Healthcare System Integration',
      description:
        'Integration testing mission for a healthcare management system connecting multiple hospital departments and external laboratory data feeds.',
      technologies: ['Postman', 'SoapUI', 'SQL', 'Jenkins'],
      features: [
        'REST & SOAP integration contract testing',
        'SQL database consistency & data flow verification',
        'Cross-module interoperability test scenarios',
        'Automated CI build verification gates',
      ],
      missionLevel: 3,
      status: 'completed',
      roleImpact: 'Zero-defect handoff across multi-department endpoints',
    },
  ],
  experience: [
    {
      id: 'st-e1',
      role: 'QA Engineer',
      company: 'Tech Solutions Inc.',
      period: '2022 – Present',
      description:
        'Leading quality assurance efforts across web and mobile releases, owning test planning, API verification, and release sign-off.',
      achievements: [
        'Reduced production bug escape rate by implementing strict regression gates',
        'Built reusable automated regression test suites for core workflows',
        'Mentored junior QA analysts in STLC and structured bug reporting',
      ],
    },
    {
      id: 'st-e2',
      role: 'Software Tester',
      company: 'Digital Innovations',
      period: '2020 – 2022',
      description:
        'Performed comprehensive manual, functional, and API testing across multiple client platforms in agile sprints.',
      achievements: [
        'Authored comprehensive test suites covering functional and edge-case flows',
        'Integrated Postman API checks into CI/CD delivery pipelines',
        'Collaborated directly with developers for rapid root-cause verification',
      ],
    },
  ],
  education: [
    {
      id: 'st-ed1',
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of Technology',
      period: '2016 – 2020',
      description: 'Focused on software engineering principles, testing methodologies, and database systems.',
    },
  ],
  certifications: [
    {
      id: 'st-c1',
      name: 'ISTQB Foundation Level',
      issuer: 'ISTQB',
      date: '2021',
    },
    {
      id: 'st-c2',
      name: 'Certified Agile Tester',
      issuer: 'ISTQB',
      date: '2022',
    },
    {
      id: 'st-c3',
      name: 'API Testing Certification',
      issuer: 'Postman',
      date: '2023',
    },
  ],
  contactEmail: 'tester@example.com',
  contactLinks: [
    { label: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
    { label: 'GitHub', url: 'https://github.com', icon: 'Github' },
  ],
};
