export interface Profile {
  name: string;
  role: string;
  tagline: string;
  focusAreas: string[];
  location: string;
  photo: string | null;
}

export interface About {
  paragraphs: string[];
  goals: string[];
}

export interface TimelineItem {
  period: string;
  place: string;
  role: string;
  description: string;
  image: string | null;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  skillsDeveloped: string[];
  tech: string[];
}

export interface Project {
  name: string;
  description: string;
  details: string;
  objective: string;
  tech: string[];
  github: string | null;
  demo: string | null;
  image: string | null;
}

export interface Certificate {
  name: string;
  institution: string;
  date: string;
  description: string;
  image: string | null;
}

export type SkillCategories = Record<string, string[]>;

export interface Resume {
  file: string | null;
  downloadName?: string;
}

export interface Contact {
  email: string;
  linkedin: string;
  github: string;
  whatsappNumber: number | null;
}

export interface PortfolioData {
  profile: Profile;
  about: About;
  timeline: TimelineItem[];
  experiences: Experience[];
  projects: Project[];
  certificates: Certificate[];
  skills: SkillCategories;
  resume: Resume;
  contact: Contact;
}
