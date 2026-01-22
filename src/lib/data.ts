import { Property, Testimonial, Service, GalleryItem, Stat } from '@/types';

export const properties: Property[] = [
  {
    id: 'prop-001',
    title: 'Luxury Villa in Banana Island',
    description: 'Stunning 6-bedroom villa with private pool, overlooking the lagoon. Features state-of-the-art amenities and 24/7 security.',
    location: 'Banana Island, Lagos',
    price: 8500000,
    priceFormatted: '₦8,500,000',
    bedrooms: 6,
    bathrooms: 7,
    sqft: 12000,
    status: 'For Sale',
    type: 'Residential',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200',
    ],
    featured: true,
    amenities: ['Swimming Pool', 'Gym', 'Security', 'Garden', 'Smart Home', 'Backup Generator'],
    yearBuilt: 2020,
    advantages: [
      'Prime location in Nigeria\'s most exclusive neighborhood',
      'Waterfront property with stunning lagoon views',
      'High appreciation potential - 15% annual growth',
      'Gated community with 24/7 security and surveillance',
      'Close to international schools and shopping centers',
      'Smart home technology pre-installed',
    ],
    legalDocuments: [
      'Certificate of Occupancy (C of O)',
      'Governor\'s Consent',
      'Survey Plan',
      'Building Approval',
      'Tax Clearance Certificate',
      'Title Verification Report',
    ],
  },
  {
    id: 'prop-002',
    title: 'Commercial Plaza in Victoria Island',
    description: 'Modern 8-story commercial building with retail spaces, offices, and underground parking.',
    location: 'Victoria Island, Lagos',
    price: 25000000,
    priceFormatted: '₦25,000,000',
    bedrooms: 0,
    bathrooms: 40,
    sqft: 80000,
    status: 'For Sale',
    type: 'Commercial',
    images: [
      'https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&w=1200',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200',
    ],
    featured: true,
    amenities: ['Parking', 'Elevators', 'Security', 'Generator', 'Central AC', 'Fiber Internet'],
    yearBuilt: 2018,
    advantages: [
      'Located in Lagos\' premier business district',
      'High rental yield - 12% annual ROI',
      'Fully occupied with blue-chip tenants',
      'Modern infrastructure with backup systems',
      'Excellent public transportation access',
      'Strong capital appreciation history',
    ],
    legalDocuments: [
      'Certificate of Occupancy (C of O)',
      'Building Plan Approval',
      'Environmental Impact Assessment',
      'Fire Safety Certificate',
      'Tax Clearance Certificate',
      'Tenancy Agreements',
    ],
  },
  {
    id: 'prop-003',
    title: '5-Acre Land in Lekki Phase 1',
    description: 'Prime land suitable for residential development, commercial complex, or mixed-use project.',
    location: 'Lekki Phase 1, Lagos',
    price: 3500000,
    priceFormatted: '₦3,500,000',
    bedrooms: 0,
    bathrooms: 0,
    sqft: 217800,
    status: 'For Sale',
    type: 'Land',
    images: [
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200',
    ],
    featured: true,
    advantages: [
      'Strategic location in rapidly developing Lekki corridor',
      'Suitable for residential estate or commercial development',
      'Clear title with no encumbrances',
      'Close to major landmarks and infrastructure',
      'High appreciation potential - area growing 20% annually',
      'Flexible payment plan available',
    ],
    legalDocuments: [
      'Certificate of Occupancy (C of O)',
      'Survey Plan',
      'Deed of Assignment',
      'Tax Clearance Certificate',
      'Development Permit Ready',
    ],
  },
  {
    id: 'prop-004',
    title: 'Waterfront Penthouse in Ikoyi',
    description: 'Exclusive penthouse with panoramic views, private elevator, and smart home features.',
    location: 'Ikoyi, Lagos',
    price: 12000000,
    priceFormatted: '₦12,000,000',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 8500,
    status: 'Sold',
    type: 'Residential',
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200',
    ],
    featured: true,
    amenities: ['Smart Home', 'Private Pool', 'Concierge', 'Wine Cellar', 'Home Theater', 'Gym'],
    yearBuilt: 2022,
    advantages: [
      'Exclusive waterfront living in Ikoyi',
      'Private elevator access to penthouse',
      'Panoramic views of Lagos lagoon',
      'Fully automated smart home system',
      'Concierge and security services included',
      'Rare opportunity in premium location',
    ],
    legalDocuments: [
      'Certificate of Occupancy (C of O)',
      'Governor\'s Consent',
      'Building Approval',
      'Structural Integrity Certificate',
    ],
  },
  {
    id: 'prop-005',
    title: 'Luxury Apartment in Abuja',
    description: 'Fully furnished 4-bedroom apartment in the heart of Abuja with premium finishes.',
    location: 'Maitama, Abuja',
    price: 2800000,
    priceFormatted: '₦2,800,000',
    bedrooms: 4,
    bathrooms: 5,
    sqft: 4500,
    status: 'For Sale',
    type: 'Residential',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200',
    ],
    featured: false,
    amenities: ['Fully Furnished', 'Gym', 'Pool', '24/7 Security', 'Parking', 'Generator'],
    yearBuilt: 2021,
    advantages: [
      'Prime location in Maitama, Abuja\'s most prestigious area',
      'Fully furnished with designer furniture',
      'Move-in ready - no additional costs',
      'Excellent for diplomats and executives',
      'Strong rental demand in the area',
      'Peaceful and secure neighborhood',
    ],
    legalDocuments: [
      'Certificate of Occupancy (C of O)',
      'Building Plan Approval',
      'Tax Clearance Certificate',
      'Furniture Inventory List',
    ],
  },
  {
    id: 'prop-006',
    title: 'Modern Duplex in Lekki',
    description: 'Contemporary 4-bedroom duplex with modern amenities in a serene estate.',
    location: 'Lekki Phase 2, Lagos',
    price: 1500000,
    priceFormatted: '₦1,500,000',
    bedrooms: 4,
    bathrooms: 5,
    sqft: 3500,
    status: 'For Sale',
    type: 'Residential',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200',
    ],
    featured: false,
    amenities: ['Parking', 'Security', 'Generator', 'Fitted Kitchen', 'BQ'],
    yearBuilt: 2022,
    advantages: [
      'Family-friendly estate with excellent facilities',
      'Modern architecture and quality finishes',
      'Good schools and shopping nearby',
      'Peaceful residential environment',
      'Flexible payment options available',
    ],
    legalDocuments: [
      'Certificate of Occupancy (C of O)',
      'Survey Plan',
      'Building Approval',
      'Estate Development Permit',
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-001',
    name: 'Adebayo Johnson',
    role: 'CEO, Tech Solutions Ltd',
    rating: 5,
    text: 'Working with Chidera was an absolute pleasure. His attention to detail and deep market knowledge made our commercial property acquisition seamless. He personally handled every aspect and ensured we got the best deal.',
    avatar: 'AJ',
    propertyType: 'Commercial Building',
    date: '2024-01-15',
  },
  {
    id: 'test-002',
    name: 'Chioma Okonkwo',
    role: 'Medical Doctor',
    rating: 5,
    text: 'Chidera helped me find my dream home in Banana Island. The entire process was transparent, and he was always available to answer my questions. I highly recommend him to anyone looking for a trustworthy real estate consultant.',
    avatar: 'CO',
    propertyType: 'Luxury Villa',
    date: '2024-02-20',
  },
  {
    id: 'test-003',
    name: 'Mohammed Bello',
    role: 'Investment Banker',
    rating: 5,
    text: 'Chidera\'s expertise in real estate investment is exceptional. He helped me invest in prime land that has appreciated significantly. His market insights and personal guidance were invaluable.',
    avatar: 'MB',
    propertyType: 'Land Investment',
    date: '2024-03-10',
  },
  {
    id: 'test-004',
    name: 'Fatima Yusuf',
    role: 'Business Owner',
    rating: 5,
    text: 'Professional, reliable, and highly knowledgeable - that\'s Chidera. He personally walked me through every step of purchasing my retail space. His legal support and negotiation skills saved me a lot of money.',
    avatar: 'FY',
    propertyType: 'Retail Space',
    date: '2024-01-30',
  },
];

export const services: Service[] = [
  {
    id: 'serv-001',
    title: 'Property Search & Acquisition',
    description: 'I personally search, vet, and present properties that match your exact requirements and budget.',
    icon: 'Home',
    features: ['Personalized Property Search', 'Market Analysis & Valuation', 'Negotiation on Your Behalf', 'Complete Closing Support'],
  },
  {
    id: 'serv-002',
    title: 'Land Acquisition',
    description: 'Expert guidance on land purchase with thorough due diligence and title verification to protect your investment.',
    icon: 'MapPin',
    features: ['Site Inspection & Analysis', 'Title Verification & Search', 'Due Diligence Investigation', 'Documentation & Registration'],
  },
  {
    id: 'serv-003',
    title: 'Real Estate Consultation',
    description: 'Professional advice on real estate investments tailored to your financial goals and risk profile.',
    icon: 'Briefcase',
    features: ['Investment Strategy Planning', 'Portfolio Review & Optimization', 'Risk Assessment & Mitigation', 'Market Trends & Insights'],
  },
  {
    id: 'serv-004',
    title: 'Legal Support & Documentation',
    description: 'I work with trusted lawyers to ensure all legal aspects of your property transaction are handled properly.',
    icon: 'Scale',
    features: ['Contract Review & Drafting', 'Legal Documentation', 'Compliance & Regulations', 'Dispute Resolution Support'],
  },
  {
    id: 'serv-005',
    title: 'Property Management',
    description: 'Comprehensive property management services to maximize your investment returns and minimize hassles.',
    icon: 'Settings',
    features: ['Tenant Screening & Management', 'Maintenance Coordination', 'Rent Collection & Accounting', 'Regular Property Inspections'],
  },
  {
    id: 'serv-006',
    title: 'After-Sales Service',
    description: 'I remain available even after the sale to ensure your transition is smooth and you\'re completely satisfied.',
    icon: 'Headphones',
    features: ['24/7 Personal Support', 'Maintenance Coordination', 'Utility Setup Assistance', 'Community Integration Help'],
  },
];

export const stats: Stat[] = [
  { id: 'stat-001', value: '8+', label: 'Years Experience', icon: 'Calendar' },
  { id: 'stat-002', value: '95+', label: 'Properties Sold', icon: 'Home' },
  { id: 'stat-003', value: '₦250M', label: 'Total Volume', icon: 'DollarSign' },
  { id: 'stat-004', value: '200+', label: 'Happy Clients', icon: 'Users' },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-001',
    src: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800',
    type: 'image',
    category: 'Residential',
    title: 'Modern Living Room',
    description: 'Elegant living space with natural lighting',
  },
  {
    id: 'gallery-002',
    src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800',
    type: 'image',
    category: 'Residential',
    title: 'Luxury Kitchen',
    description: 'State-of-the-art kitchen appliances',
  },
  {
    id: 'gallery-003',
    src: 'https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&w=800',
    type: 'image',
    category: 'Commercial',
    title: 'Office Building',
    description: 'Modern commercial space',
  },
  {
    id: 'gallery-004',
    src: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800',
    type: 'image',
    category: 'Land',
    title: 'Development Land',
    description: 'Prime location for development',
  },
  {
    id: 'gallery-005',
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800',
    type: 'image',
    category: 'Residential',
    title: 'Contemporary Home',
    description: 'Modern architectural design',
  },
  {
    id: 'gallery-006',
    src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800',
    type: 'image',
    category: 'Residential',
    title: 'Master Bedroom',
    description: 'Luxurious bedroom suite',
  },
];

export const contactInfo = {
  phone: {
    primary: '+2348163642652',
    secondary: '+2348163642652',
  },
  email: 'chidera@chideraestates.com',
  address: '123 Luxury Avenue, Victoria Island, Lagos, Nigeria',
  whatsapp: {
    number: '+2348163642652',
    message: 'Hello Chidera, I found your website and I\'m interested in discussing real estate opportunities.',
  },
  social: {
    instagram: 'https://instagram.com/chidera_estates',
    facebook: 'https://facebook.com/chideraestates',
    linkedin: 'https://linkedin.com/in/chidera-estates',
  },
  workingHours: 'Monday - Friday: 9:00 AM - 6:00 PM | Saturday: 10:00 AM - 4:00 PM',
};

// Personal bio data for About Me page
export const personalBio = {
  name: 'Chidera Okafor',
  title: 'Licensed Real Estate Consultant',
  tagline: 'Your Trusted Partner in Premium Real Estate',
  yearsOfExperience: 8,
  specialization: 'Luxury Residential & Commercial Properties',
  story: `I started my journey in real estate over 8 years ago with a simple mission: to help people find not just properties, but their perfect homes and investment opportunities. What began as a passion for architecture and community development has evolved into a thriving consultancy that has helped over 200 clients achieve their real estate dreams.

My approach is personal and hands-on. I believe that buying property is one of the most important decisions you'll make, and you deserve a consultant who treats your investment with the same care as their own. That's why I personally handle every aspect of your transaction, from the initial search to the final handover and beyond.`,

  education: [
    {
      degree: 'Bachelor of Science in Estate Management',
      institution: 'University of Lagos',
      year: '2014',
    },
    {
      degree: 'Master of Business Administration (MBA)',
      institution: 'Lagos Business School',
      year: '2018',
    },
  ],

  certifications: [
    'Licensed Estate Surveyor and Valuer (ESV)',
    'Member, Nigerian Institution of Estate Surveyors and Valuers (NIESV)',
    'Certified Real Estate Consultant',
    'Property Investment Specialist',
  ],

  coreValues: [
    {
      title: 'Integrity',
      description: 'I believe in complete transparency and honesty in every transaction.',
    },
    {
      title: 'Excellence',
      description: 'I strive to exceed expectations and deliver exceptional results.',
    },
    {
      title: 'Personal Touch',
      description: 'Every client receives my personal attention and dedicated service.',
    },
    {
      title: 'Long-term Relationships',
      description: 'I build lasting relationships, not just one-time transactions.',
    },
  ],

  personalInterests: [
    'Architecture and urban planning',
    'Community development projects',
    'Mentoring young professionals',
    'Photography and travel',
  ],
};

export const caseStudies = [
  {
    id: 'case-001',
    clientName: 'Adeyinka & Folake Okafor',
    clientTitle: 'Young Professionals - First-time Buyers',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600',
    quote: 'Chidera made our first home purchase stress-free. She handled everything professionally and even got us a better price than our offer. We now own our dream home in Lekki!',
    property: 'Modern 4-Bedroom Duplex, Lekki Phase 2',
    location: 'Lagos',
    results: [
      'Saved ₦15M on negotiation',
      'Fast-tracked paperwork',
      'Moved in within 6 weeks'
    ]
  },
  {
    id: 'case-002',
    clientName: 'Chinedu Nwankwo',
    clientTitle: 'Entrepreneur - Real Estate Investor',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600',
    quote: 'I wanted to diversify my investment portfolio, and Chidera identified a commercial property that generates 15% annual returns. Best investment decision I made this year!',
    property: 'Commercial Office Space, Victoria Island',
    location: 'Lagos',
    results: [
      '₦2M monthly rental income',
      '15% annual ROI',
      'Fully tenanted'
    ]
  },
  {
    id: 'case-003',
    clientName: 'Mrs. Ife Adebayo',
    clientTitle: 'Retired Executive - Seeking Peaceful Living',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600',
    quote: 'At retirement, I wanted a serene property away from city hustle. Chidera found me a beautiful estate in Ibeju-Lekki with amazing views. I couldn\'t be happier!',
    property: 'Luxury Residential Estate, Ibeju-Lekki',
    location: 'Lagos',
    results: [
      'Found dream retirement home',
      'Peaceful location',
      'Excellent value for money'
    ]
  },
  {
    id: 'case-004',
    clientName: 'James & Sarah Okoro',
    clientTitle: 'Expat Family - Relocating to Lagos',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600',
    quote: 'Moving to a new country was daunting, but Chidera made it seamless. She understood our needs perfectly and secured a fantastic property. The whole process took just 4 weeks!',
    property: 'Luxury Apartment, Banana Island',
    location: 'Lagos',
    results: [
      'Relocated within 4 weeks',
      'Premium location secured',
      'Full legal compliance ensured'
    ]
  },
  {
    id: 'case-005',
    clientName: 'Dr. Emeka Obi',
    clientTitle: 'Medical Professional - Portfolio Expansion',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600',
    quote: 'Chidera helped me identify multiple investment properties that complement my portfolio. Her market knowledge is unmatched, and her due diligence process is thorough.',
    property: 'Multiple Residential Units, Various Locations',
    location: 'Lagos',
    results: [
      'Acquired 3 properties',
      '₦5M+ annual rental income',
      'Diversified portfolio'
    ]
  },
  {
    id: 'case-006',
    clientName: 'Zainab Mohammed',
    clientTitle: 'Business Owner - Commercial Expansion',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600',
    quote: 'When I needed office space for my growing business, Chidera sourced options that fit perfectly. She even helped negotiate favorable lease terms. Professional and results-driven!',
    property: 'Grade A Office Space, Ikoyi',
    location: 'Lagos',
    results: [
      'Found ideal office space',
      'Negotiated 10% better terms',
      'Ready for immediate occupancy'
    ]
  }
];
