export interface Service {
  slug: string;
  title: string;
  description: string;
  icon?: string;
}

export interface Zone {
  slug: string;
  name: string;
  description: string;
  cities: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  content: string;
  rating: number;
}

export interface FormData {
  type?: 'copropriete' | 'bureaux' | 'commerce';
  surface?: string;
  frequency?: 'quotidien' | 'hebdomadaire' | 'mensuel';
  address?: string;
  city?: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  consent?: boolean;
  honeypot?: string;
}
