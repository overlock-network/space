export interface Template {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  tags: string[];
  stack: string[];
  creator: string;
  verified: boolean;
  featured: boolean;
  trending: boolean;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  deploymentType: "Local" | "Remote" | "Hybrid" | "Cloud";
  estimatedSetupTime: string;
  downloads: number;
  updatedAt: string;
  screenshots: string[];
  requirements: string[];
  steps: string[];
  relatedTemplates: string[];
  ociRegistry: string;
}

export interface Creator {
  id: string;
  slug: string;
  name: string;
  avatar: string;
  bio: string;
  shortBio: string;
  verified: boolean;
  templateCount: number;
  followers: number;
  totalDeployments: number;
  specialties: string[];
  joinedAt: string;
  links: {
    github?: string;
    twitter?: string;
    website?: string;
  };
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  templateCount: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface StackItem {
  name: string;
  slug: string;
  icon: string;
  templateCount: number;
}
