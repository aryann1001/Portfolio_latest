export type SocialLink = {
  label: string;
  url: string;
  icon?: "github" | "linkedin" | "email" | "website";
};

export type QuickFact = {
  label: string;
  value: string;
};

export type SkillEntry = {
  name: string;
  category?: string;
};

export type ProjectEntry = {
  id: string;
  title: string;
  description: string;
  repoUrl?: string;
  demoUrl?: string;
  tech: string[];
  date?: string;
  featured?: boolean;
};

export type ExperienceEntry = {
  company: string;
  title: string;
  period: string;
  location?: string;
  bullets: string[];
};

export type PortfolioData = {
  profile: {
    fullName: string;
    role: string;
    email: string;
    phone: string;
    location: string;
  };
  social: SocialLink[];
  hero: {
    eyebrow?: string;
    tagline: string;
    subtitle: string;
  };
  about: {
    paragraphs: string[];
    quickFacts: QuickFact[];
  };
  skills: SkillEntry[];
  projects: ProjectEntry[];
  experience: ExperienceEntry[];
  contact: {
    headline: string;
    availability?: string;
  };
};
