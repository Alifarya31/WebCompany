// Company types
export interface CompanyInfo {
  name: string;
  fullName: string;
  business: string;
  address: string;
  phone: string;
  email: string;
  npwp: string;
  whatsapp: string;
}

// Service types
export interface Service {
  id: string;
  name: string;
  description: string;
  features: string[];
  icon: string;
  popular?: boolean;
}

// Portfolio types
export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  url?: string;
  technologies: string[];
}

// Package types
export interface Package {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  popular?: boolean;
  duration: string;
}

// Contact form types
export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

// Animation types
export interface AnimationProps {
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  stagger?: number;
}

// SEO types
export interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
}