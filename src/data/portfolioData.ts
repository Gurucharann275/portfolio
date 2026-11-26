export type ProjectCategory = 'Mobile' | 'AI' | 'Systems';

export type ProjectFilter = 'All' | ProjectCategory;

export interface NavItem {
  label: string;
  href: string;
}

export interface ProfileConfig {
  name: string;
  handle: string;
  monogram: string;
  brandDomain: string;
  versionTag: string;
  headline: string;
  bio: string;
  location: string;
  availability: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  navItems: NavItem[];
  heroTerminalLines: {
    command: string;
    output: string[];
  };
  highlights: {
    label: string;
    value: string;
  }[];
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  tags: string[];
  description: string;
  highlights: string[];
  year: string;
  status: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'smartphone' | 'code' | 'sparkles' | 'terminal';
  skills: string[];
}

export interface Milestone {
  id: string;
  title: string;
  period: string;
  type: 'Hackathon' | 'Competition' | 'Education' | 'Internship';
  organization: string;
  description: string;
  tags: string[];
}

export interface PortfolioData {
  profile: ProfileConfig;
  projectFilters: ProjectFilter[];
  projects: Project[];
  skillCategories: SkillCategory[];
  milestones: Milestone[];
  contact: {
    heading: string;
    subheading: string;
    ctaNote: string;
  };
  footer: {
    tagline: string;
  };
}

export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Seelamsetti Guru Charan',
    handle: 'Gurucharann275',
    monogram: 'SGC',
    brandDomain: 'guru.dev',
    versionTag: "v1.0 • B.Tech CS '29",
    headline: 'Seelamsetti Guru Charan.',
    bio: 'Nil — no projects, work experience, or stats listed yet.',
    location: 'India',
    availability: 'Projects: 0 · Work: Nil',
    email: 'sg458168@gmail.com',
    githubUrl: 'https://github.com/Gurucharann275',
    linkedinUrl: 'https://www.linkedin.com/in/guru-charan-27095a428',
    navItems: [
      { label: 'Projects', href: '#projects' },
      { label: 'Skills', href: '#skills' },
      { label: 'Timeline', href: '#timeline' },
      { label: 'Contact', href: '#contact' },
    ],
    heroTerminalLines: {
      command: 'cat ~/profile.json',
      output: [
        '{',
        '  "name": "Seelamsetti Guru Charan",',
        '  "github": "@Gurucharann275",',
        '  "projects": 0,',
        '  "work": "Nil",',
        '  "skills": 0,',
        '  "milestones": 0',
        '}',
      ],
    },
    highlights: [
      { label: 'Projects', value: '0' },
      { label: 'Work / Experience', value: 'Nil' },
      { label: 'Milestones', value: '0' },
    ],
  },

  projectFilters: ['All', 'Mobile', 'AI', 'Systems'],

  projects: [],

  skillCategories: [],

  milestones: [],

  contact: {
    heading: 'Get in touch.',
    subheading: 'Reach out directly via email or connect on GitHub and LinkedIn.',
    ctaNote: '',
  },

  footer: {
    tagline: 'Engineered with React, TypeScript & Tailwind CSS.',
  },
};
