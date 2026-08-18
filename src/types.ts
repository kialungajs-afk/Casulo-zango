export interface CampusLocation {
  id: string;
  name: string;
  badge: string;
  phone: string[];
  tollFree?: string;
  address: string;
  reference: string;
  email: string;
  hours: string;
  mapUrl?: string;
}

export interface CourseItem {
  id: string;
  title: string;
  category: 'Administrativas' | 'Tecnológicas' | 'Técnicas' | 'Gestão & Negócios' | 'Segurança';
  duration: string;
  investment?: string;
  discountBadge?: string;
  schedule?: string;
  startDate?: string;
  level: string;
  description: string;
  highlights: string[];
  benefits: string[];
  certification: string;
  popular?: boolean;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  course: string;
  quote: string;
  avatar?: string;
  role: string;
  company?: string;
  year: string;
  rating?: number;
}

export interface StatItem {
  id: string;
  number: number;
  suffix: string;
  title: string;
  description: string;
  color: string;
  iconType: 'handshake' | 'graduation' | 'business' | 'students' | 'certificate' | 'clock';
}
