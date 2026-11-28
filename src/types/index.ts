export type WorldId = 'software-tester' | 'laravel-developer' | 'data-scientist';

export interface Character {
  id: WorldId;
  name: string;
  title: string;
  worldName: string;
  subtitle: string;
  skillCategory: string;
  image: string;
  color: string;
  colorSecondary: string;
  colorAccent: string;
  bgColor: string;
  glowClass: string;
  glowBoxClass: string;
  fontFamily: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
  category?: string;
  description?: string;
}

export interface TechItem {
  name: string;
  category: string;
  proficiency: number;
  description: string;
  badge?: string;
}

export interface ProjectScreenshot {
  title: string;
  caption: string;
  themeColor: string;
  accentColor: string;
  highlights: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  image?: string;
  screenshots?: ProjectScreenshot[];
  liveUrl?: string;
  githubUrl?: string;
  missionLevel?: number;
  status: 'completed' | 'in-progress';
  roleImpact?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface WorldData {
  character: Character;
  heroTagline: string;
  heroDescription: string;
  aboutText: string;
  location?: string;
  skills: Skill[];
  toolsOrTech: TechItem[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  contactEmail: string;
  contactLinks: { label: string; url: string; icon: string }[];
}

export interface Section {
  id: string;
  label: string;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  xp: number;
  world?: WorldId | 'all';
}

export type GameState = 'intro' | 'character-select' | 'playing';
