export interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  priceFormatted: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  status: 'For Sale' | 'Sold' | 'Pending';
  type: 'Residential' | 'Commercial' | 'Land';
  images: string[];
  featured: boolean;
  amenities?: string[];
  yearBuilt?: number;
  advantages?: string[];
  legalDocuments?: string[];
  virtualTourUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
  propertyType: string;
  date: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  src: string;
  type: 'image' | 'video';
  category: 'All' | 'Residential' | 'Commercial' | 'Land';
  title?: string;
  description?: string;
  thumbnail?: string;
}

export interface ContactInfo {
  phone: {
    primary: string;
    secondary?: string;
  };
  email: string;
  address: string;
  whatsapp: {
    number: string;
    message: string;
  };
  social: {
    instagram: string;
    facebook: string;
    linkedin?: string;
  };
  workingHours: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
  section: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  clientTitle: string;
  image: string;
  quote: string;
  property: string;
  location: string;
  results: string[];
}
