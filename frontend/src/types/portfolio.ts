export interface Profile {
  name: string;
  role: string;
  pitch: string;
  secondaryPitch: string;
  email: string;
  location: string;
  availability: string;
  spokenLanguages: string[];
}

export interface ProjectLinks {
  code: string;
  live: string;
}

export interface Project {
  title: string;
  year: string;
  problem: string;
  whatIDid: string;
  stack: string[];
  links: ProjectLinks;
}

export interface Experience {
  company: string;
  role: string;
  dates: string;
  achievements: string[];
}

export interface Skills {
  languages: string[];
  backendAndApis: string[];
  frontend: string[];
  databases: string[];
  devopsAndSecurity: string[];
  aiAndData: string[];
  cloud: string[];
  monitoring: string[];
}

export interface Education {
  degree: string;
  school: string;
  dates: string;
  notes: string;
}

export interface Links {
  linkedin: string;
  github: string;
  email: string;
}

export interface ShortItem {
  title: string;
  url: string;
  cover: string;
}

export interface Portfolio {
  profile: Profile;
  highlights: string[];
  projects: Project[];
  experience: Experience[];
  skills: Skills;
  education: Education[];
  certifications: string[];
  links: Links;
  shorts: ShortItem[];
}

export interface ContactRequest {
  name: string;
  email: string;
  message: string;
  website: string;
}
