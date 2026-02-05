
export interface Project {
  id: string;
  title: string;
  type: 'Business' | 'eCommerce' | 'Landing Page';
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  imageUrl: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Service {
  title: string;
  description: string;
  outcomes: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  isDemo?: boolean;
}
