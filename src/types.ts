export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  url: string;
  githubUrl?: string;
  tags: string[];
  category: 'web' | 'mobile' | 'ecommerce' | 'social';
  imagePlaceholder?: string;
  features?: string[];
}

export interface ExperienceItem {
  id: string;
  date: string;
  title: string;
  company: string;
  description: string;
  curriculumOverview?: string;
  tags: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: number;
  credentialUrl: string;
  iconType: 'csharp' | 'php' | 'cyber' | 'network' | 'basics' | 'addressing' | 'devices' | 'support';
}

export interface SkillCategory {
  title: string;
  skills: { name: string; icon: string }[];
}
