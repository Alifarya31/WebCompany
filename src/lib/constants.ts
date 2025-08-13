import { CompanyInfo, Service, PortfolioItem, Package } from '@/types';

// Company information
export const COMPANY_INFO: CompanyInfo = {
  name: 'PT. Inti Aryatama Mandiri',
  fullName: 'PT. INTI ARYATAMA MANDIRI',
  business: 'Professional Web Development & IT Solutions',
  address: 'Jalan Pendidikan Blok GC No.1 No.4, RT.5/RW.3, Mangunjaya, Kec. Tambun Sel., Kabupaten Bekasi, Jawa Barat 17510',
  phone: '0812 8118 7427',
  email: 'intiaryatama.mandiri@gmail.com',
  npwp: '012396256543500',
  whatsapp: '6281281187427'
};

// Services data
export const SERVICES: Service[] = [
  {
    id: 'company-profile',
    name: 'Company Profile Website',
    description: 'Professional corporate website to showcase your business identity and services',
    features: [
      'Responsive Design',
      'Professional Layout',
      'SEO Optimized',
      'Contact Integration',
      'Content Management',
      'Mobile Friendly'
    ],
    icon: 'Building2',
    popular: true
  },
  {
    id: 'ecommerce',
    name: 'E-commerce Development',
    description: 'Complete online store solution with payment gateway and inventory management',
    features: [
      'Shopping Cart System',
      'Payment Gateway Integration',
      'Inventory Management',
      'Order Tracking',
      'Admin Dashboard',
      'Security Features'
    ],
    icon: 'ShoppingCart'
  },
  {
    id: 'landing-page',
    name: 'Landing Pages',
    description: 'High-converting landing pages optimized for marketing campaigns',
    features: [
      'Conversion Optimized',
      'Fast Loading',
      'A/B Testing Ready',
      'Analytics Integration',
      'Lead Capture Forms',
      'Mobile Responsive'
    ],
    icon: 'Target'
  },
  {
    id: 'web-app',
    name: 'Web Applications',
    description: 'Custom web applications tailored to your business needs',
    features: [
      'Custom Functionality',
      'Database Integration',
      'User Management',
      'API Development',
      'Cloud Integration',
      'Scalable Architecture'
    ],
    icon: 'Code'
  },
  {
    id: 'maintenance',
    name: 'Website Maintenance',
    description: 'Ongoing support and maintenance for your website',
    features: [
      'Regular Updates',
      'Security Monitoring',
      'Backup Services',
      'Performance Optimization',
      'Content Updates',
      '24/7 Support'
    ],
    icon: 'Settings'
  },
  {
    id: 'hosting',
    name: 'Domain & Hosting',
    description: 'Reliable domain registration and web hosting services',
    features: [
      'Domain Registration',
      'SSL Certificate',
      'Email Hosting',
      'CDN Integration',
      'Daily Backups',
      '99.9% Uptime'
    ],
    icon: 'Server'
  }
];

// Portfolio data
export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'portfolio-1',
    title: 'PT. Global Technology Solutions',
    description: 'Corporate website for technology consulting company',
    category: 'Company Profile',
    image: '/portfolio/portfolio-1.jpg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS']
  },
  {
    id: 'portfolio-2',
    title: 'Mandiri Fashion Store',
    description: 'E-commerce platform for fashion retailer',
    category: 'E-commerce',
    image: '/portfolio/portfolio-2.jpg',
    technologies: ['React', 'Node.js', 'MongoDB']
  },
  {
    id: 'portfolio-3',
    title: 'Digital Marketing Campaign',
    description: 'High-converting landing page for marketing agency',
    category: 'Landing Page',
    image: '/portfolio/portfolio-3.jpg',
    technologies: ['Next.js', 'Framer Motion', 'Tailwind CSS']
  },
  {
    id: 'portfolio-4',
    title: 'Healthcare Management System',
    description: 'Web application for clinic management',
    category: 'Web Application',
    image: '/portfolio/portfolio-4.jpg',
    technologies: ['React', 'Express.js', 'PostgreSQL']
  },
  {
    id: 'portfolio-5',
    title: 'Restaurant Chain Website',
    description: 'Multi-location restaurant website with online ordering',
    category: 'Company Profile',
    image: '/portfolio/portfolio-5.jpg',
    technologies: ['Next.js', 'Stripe API', 'Tailwind CSS']
  },
  {
    id: 'portfolio-6',
    title: 'Educational Platform',
    description: 'Online learning management system',
    category: 'Web Application',
    image: '/portfolio/portfolio-6.jpg',
    technologies: ['React', 'Django', 'PostgreSQL']
  }
];

// Packages data
export const PACKAGES: Package[] = [
  {
    id: 'starter',
    name: 'Starter Package',
    description: 'Perfect for small businesses and startups',
    price: 'Rp 3,500,000',
    duration: '2-3 weeks',
    features: [
      'Up to 5 pages',
      'Responsive design',
      'Basic SEO setup',
      'Contact form',
      'Social media integration',
      '3 months support'
    ]
  },
  {
    id: 'professional',
    name: 'Professional Package',
    description: 'Ideal for growing businesses',
    price: 'Rp 7,500,000',
    duration: '3-4 weeks',
    popular: true,
    features: [
      'Up to 10 pages',
      'Advanced responsive design',
      'Complete SEO optimization',
      'Content management system',
      'Analytics integration',
      'Blog functionality',
      '6 months support'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise Package',
    description: 'For large businesses and e-commerce',
    price: 'Rp 15,000,000',
    duration: '4-6 weeks',
    features: [
      'Unlimited pages',
      'Custom functionality',
      'E-commerce integration',
      'Advanced security',
      'Performance optimization',
      'Third-party integrations',
      '12 months support'
    ]
  }
];

// Why choose us reasons
export const WHY_CHOOSE_US = [
  {
    title: 'Experienced Team',
    description: 'Our team has years of experience in web development and IT solutions',
    icon: 'Users'
  },
  {
    title: 'Modern Technology',
    description: 'We use the latest technologies and frameworks for optimal performance',
    icon: 'Zap'
  },
  {
    title: 'Responsive Design',
    description: 'All our websites are fully responsive and mobile-friendly',
    icon: 'Smartphone'
  },
  {
    title: 'SEO Optimized',
    description: 'Built with SEO best practices to improve your search rankings',
    icon: 'Search'
  },
  {
    title: 'Fast Support',
    description: '24/7 customer support to help you whenever you need assistance',
    icon: 'MessageCircle'
  },
  {
    title: 'Competitive Pricing',
    description: 'Quality services at competitive prices with transparent pricing',
    icon: 'DollarSign'
  }
];

// Navigation links
export const NAVIGATION = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' }
];

// Social media links
export const SOCIAL_LINKS = [
  {
    name: 'WhatsApp',
    url: `https://wa.me/${COMPANY_INFO.whatsapp}`,
    icon: 'MessageCircle'
  },
  {
    name: 'Email',
    url: `mailto:${COMPANY_INFO.email}`,
    icon: 'Mail'
  },
  {
    name: 'Phone',
    url: `tel:${COMPANY_INFO.phone}`,
    icon: 'Phone'
  }
];