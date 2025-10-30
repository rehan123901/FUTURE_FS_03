// Mock data structure that simulates what would come from Strapi CMS

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  brand: string;
  colors: string[];
  sizes: string[];
  images: string[];
  inStock: boolean;
  isFeatured: boolean;
  isNew: boolean;
  isOnSale: boolean;
  rating: number;
  reviewCount: number;
  features: string[];
  specifications: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  parentCategory?: number;
  productCount: number;
  isActive: boolean;
}

export interface HeroBanner {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  ctaSecondaryText?: string;
  ctaSecondaryLink?: string;
  isActive: boolean;
  order: number;
}

// Mock Products Data
export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Air Max 270',
    slug: 'air-max-270',
    description: 'Maximum comfort meets maximum style with the Air Max 270. Featuring the largest Air Max unit ever, this shoe delivers all-day comfort.',
    price: 150,
    originalPrice: 170,
    category: 'Running',
    subcategory: 'Daily Running',
    brand: 'Nike',
    colors: ['Black', 'White', 'Blue', 'Red'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    images: ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    inStock: true,
    isFeatured: true,
    isNew: false,
    isOnSale: true,
    rating: 4.5,
    reviewCount: 1247,
    features: ['Air Max Technology', 'Mesh Upper', 'Rubber Outsole', 'Lightweight'],
    specifications: {
      'Weight': '280g',
      'Heel Height': '32mm',
      'Forefoot Height': '12mm',
      'Drop': '20mm'
    },
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T15:30:00Z'
  },
  {
    id: 2,
    name: 'Air Force 1',
    slug: 'air-force-1',
    description: 'The original basketball shoe that became a cultural icon. The Air Force 1 combines classic style with modern comfort.',
    price: 90,
    category: 'Lifestyle',
    subcategory: 'Classic',
    brand: 'Nike',
    colors: ['White', 'Black', 'Red', 'Blue'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    images: ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    inStock: true,
    isFeatured: true,
    isNew: false,
    isOnSale: false,
    rating: 4.7,
    reviewCount: 2156,
    features: ['Air-Sole Unit', 'Leather Upper', 'Rubber Outsole', 'Classic Design'],
    specifications: {
      'Weight': '420g',
      'Heel Height': '25mm',
      'Forefoot Height': '15mm',
      'Drop': '10mm'
    },
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-15T12:00:00Z'
  },
  {
    id: 3,
    name: 'React Element 55',
    slug: 'react-element-55',
    description: 'React foam technology provides all-day comfort and energy return for your daily runs and workouts.',
    price: 130,
    category: 'Running',
    subcategory: 'Daily Running',
    brand: 'Nike',
    colors: ['Gray', 'White', 'Green', 'Orange'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    images: ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    inStock: true,
    isFeatured: true,
    isNew: true,
    isOnSale: false,
    rating: 4.3,
    reviewCount: 892,
    features: ['React Foam', 'Mesh Upper', 'Rubber Outsole', 'Energy Return'],
    specifications: {
      'Weight': '250g',
      'Heel Height': '28mm',
      'Forefoot Height': '18mm',
      'Drop': '10mm'
    },
    createdAt: '2024-02-01T08:00:00Z',
    updatedAt: '2024-02-05T14:00:00Z'
  },
  {
    id: 4,
    name: 'Dunk Low',
    slug: 'dunk-low',
    description: 'Classic basketball-inspired design meets modern skateboarding performance in the Dunk Low.',
    price: 110,
    category: 'Skateboarding',
    subcategory: 'Skate Shoes',
    brand: 'Nike',
    colors: ['Black', 'White', 'Pink', 'Yellow'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    images: ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    inStock: true,
    isFeatured: true,
    isNew: false,
    isOnSale: false,
    rating: 4.6,
    reviewCount: 1567,
    features: ['Leather Upper', 'Foam Midsole', 'Rubber Outsole', 'Skate-Ready'],
    specifications: {
      'Weight': '380g',
      'Heel Height': '22mm',
      'Forefoot Height': '12mm',
      'Drop': '10mm'
    },
    createdAt: '2024-01-20T11:00:00Z',
    updatedAt: '2024-01-25T16:00:00Z'
  },
  {
    id: 5,
    name: 'Air Jordan 1 Retro High',
    slug: 'air-jordan-1-retro-high',
    description: 'The shoe that started it all. The Air Jordan 1 Retro High brings back the iconic design that changed basketball forever.',
    price: 170,
    category: 'Basketball',
    subcategory: 'Retro',
    brand: 'Jordan',
    colors: ['Black/White', 'Red/White', 'Blue/White', 'Black/Red'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    images: ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    inStock: true,
    isFeatured: false,
    isNew: false,
    isOnSale: false,
    rating: 4.8,
    reviewCount: 3421,
    features: ['Air-Sole Unit', 'Leather Upper', 'Rubber Outsole', 'High-Top Design'],
    specifications: {
      'Weight': '450g',
      'Heel Height': '30mm',
      'Forefoot Height': '20mm',
      'Drop': '10mm'
    },
    createdAt: '2024-01-05T07:00:00Z',
    updatedAt: '2024-01-10T13:00:00Z'
  },
  {
    id: 6,
    name: 'Pegasus 40',
    slug: 'pegasus-40',
    description: 'The perfect balance of comfort and performance. The Pegasus 40 is designed for runners who want it all.',
    price: 120,
    originalPrice: 140,
    category: 'Running',
    subcategory: 'Daily Running',
    brand: 'Nike',
    colors: ['White', 'Black', 'Blue', 'Green'],
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
    images: ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    inStock: true,
    isFeatured: false,
    isNew: true,
    isOnSale: true,
    rating: 4.4,
    reviewCount: 987,
    features: ['React Foam', 'Mesh Upper', 'Rubber Outsole', 'Responsive Cushioning'],
    specifications: {
      'Weight': '270g',
      'Heel Height': '26mm',
      'Forefoot Height': '16mm',
      'Drop': '10mm'
    },
    createdAt: '2024-02-10T09:00:00Z',
    updatedAt: '2024-02-15T11:00:00Z'
  }
];

// Mock Categories Data
export const mockCategories: Category[] = [
  {
    id: 1,
    name: 'Running',
    slug: 'running',
    description: 'Performance running shoes for every mile',
    image: '/api/placeholder/600/400',
    productCount: 45,
    isActive: true
  },
  {
    id: 2,
    name: 'Basketball',
    slug: 'basketball',
    description: 'Court-ready shoes for the game',
    image: '/api/placeholder/600/400',
    productCount: 32,
    isActive: true
  },
  {
    id: 3,
    name: 'Training',
    slug: 'training',
    description: 'Versatile shoes for gym and training',
    image: '/api/placeholder/600/400',
    productCount: 28,
    isActive: true
  },
  {
    id: 4,
    name: 'Lifestyle',
    slug: 'lifestyle',
    description: 'Street-ready style for everyday wear',
    image: '/api/placeholder/600/400',
    productCount: 67,
    isActive: true
  },
  {
    id: 5,
    name: 'Skateboarding',
    slug: 'skateboarding',
    description: 'Durable shoes built for the streets',
    image: '/api/placeholder/600/400',
    productCount: 23,
    isActive: true
  }
];

// Mock Hero Banners Data
export const mockHeroBanners: HeroBanner[] = [
  {
    id: 1,
    title: 'Just Do It',
    subtitle: 'New Collection',
    description: 'Discover the latest in athletic performance and style. From running to basketball, find your perfect gear.',
    image: '/api/placeholder/1200/600',
    ctaText: 'Shop Now',
    ctaLink: '/shop',
    ctaSecondaryText: 'New Arrivals',
    ctaSecondaryLink: '/new-arrivals',
    isActive: true,
    order: 1
  },
  {
    id: 2,
    title: 'Air Max Day',
    subtitle: 'Celebrate Innovation',
    description: 'Join us in celebrating the revolutionary Air Max technology that changed the game forever.',
    image: '/api/placeholder/1200/600',
    ctaText: 'Explore Air Max',
    ctaLink: '/air-max',
    ctaSecondaryText: 'Learn More',
    ctaSecondaryLink: '/air-max-story',
    isActive: true,
    order: 2
  }
];

// API Functions (simulating Strapi API calls)
export const getProducts = async (params?: {
  featured?: boolean;
  category?: string;
  limit?: number;
  offset?: number;
}): Promise<Product[]> => {
  let filteredProducts = [...mockProducts];
  
  if (params?.featured) {
    filteredProducts = filteredProducts.filter(product => product.isFeatured);
  }
  
  if (params?.category) {
    filteredProducts = filteredProducts.filter(product => 
      product.category.toLowerCase() === params.category?.toLowerCase()
    );
  }
  
  const offset = params?.offset || 0;
  const limit = params?.limit || filteredProducts.length;
  
  return filteredProducts.slice(offset, offset + limit);
};

export const getProductBySlug = async (slug: string): Promise<Product | null> => {
  return mockProducts.find(product => product.slug === slug) || null;
};

export const getCategories = async (): Promise<Category[]> => {
  return mockCategories.filter(category => category.isActive);
};

export const getHeroBanners = async (): Promise<HeroBanner[]> => {
  return mockHeroBanners
    .filter(banner => banner.isActive)
    .sort((a, b) => a.order - b.order);
};
