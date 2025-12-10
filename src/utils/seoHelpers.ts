/**
 * SEO Helpers
 * The "Invisible Semantic Layer" that makes 3D sites crawlable
 * 
 * This is the SECRET SAUCE that lets you have beautiful 3D
 * while still ranking on Google.
 * 
 * The Cracked Grain / The Nurserie - Bryant, AR
 */

import type { Product, Category } from './useProducts';

// ============================================
// TYPES
// ============================================

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
  jsonLd?: Record<string, any>;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface LocalBusinessData {
  name: string;
  description: string;
  url: string;
  telephone?: string;
  email?: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo?: {
    latitude: number;
    longitude: number;
  };
  openingHours?: string[];
  priceRange?: string;
  image?: string;
  sameAs?: string[]; // Social media links
}

// ============================================
// STORE CONFIGURATION
// ============================================

export const STORE_INFO: LocalBusinessData = {
  name: 'The Cracked Grain',
  description: 'Premium homebrew supplies, equipment, and ingredients in Bryant, Arkansas. Part of The Nurserie family.',
  url: 'https://thecrackedgrain.com',
  telephone: '+1-501-XXX-XXXX', // Update with real number
  email: 'info@thecrackedgrain.com',
  address: {
    streetAddress: '123 Main Street', // Update with real address
    addressLocality: 'Bryant',
    addressRegion: 'AR',
    postalCode: '72022',
    addressCountry: 'US',
  },
  geo: {
    latitude: 34.5959, // Update with real coordinates
    longitude: -92.4890,
  },
  openingHours: [
    'Mo-Fr 10:00-18:00',
    'Sa 10:00-16:00',
  ],
  priceRange: '$$',
  sameAs: [
    'https://facebook.com/thecrackedgrain',
    'https://instagram.com/thecrackedgrain',
  ],
};

export const NURSERIE_INFO: LocalBusinessData = {
  name: 'The Nurserie',
  description: 'Your local source for houseplants, hydroponics, garden supplies, homebrew ingredients, and market goods in Bryant, Arkansas.',
  url: 'https://thenurserie.com',
  telephone: '+1-501-XXX-XXXX',
  email: 'info@thenurserie.com',
  address: STORE_INFO.address,
  geo: STORE_INFO.geo,
  openingHours: STORE_INFO.openingHours,
  priceRange: '$$',
  sameAs: [
    'https://facebook.com/thenurserie',
    'https://instagram.com/thenurserie',
  ],
};

// ============================================
// SEO METADATA GENERATORS
// ============================================

/**
 * Generate homepage SEO metadata
 */
export function getHomePageSEO(store: 'crackedgrain' | 'nurserie' = 'crackedgrain'): SEOMetadata {
  if (store === 'crackedgrain') {
    return {
      title: 'The Cracked Grain | Premium Homebrew Supplies | Bryant, AR',
      description: 'Arkansas\'s premier homebrew supply store. Quality grains, hops, yeast, and equipment for craft brewers. Free shipping on orders over $99. Located in Bryant, AR.',
      keywords: [
        'homebrew supplies Arkansas',
        'homebrew store Little Rock',
        'beer brewing supplies Bryant AR',
        'homebrew equipment',
        'craft brewing ingredients',
        'home brewing Arkansas',
      ],
      canonical: 'https://thecrackedgrain.com',
      ogTitle: 'The Cracked Grain - Brew Bold',
      ogDescription: 'Premium homebrew supplies for Arkansas craft brewers',
      ogImage: 'https://thecrackedgrain.com/og-image.jpg',
      ogType: 'website',
      twitterCard: 'summary_large_image',
      jsonLd: generateLocalBusinessSchema(STORE_INFO),
    };
  }

  return {
    title: 'The Nurserie | Plants, Hydroponics & Homebrew | Bryant, AR',
    description: 'The Nurserie offers houseplants, hydroponic supplies, homebrew ingredients, garden products, and local market goods in Bryant, Arkansas.',
    keywords: [
      'plant store Bryant Arkansas',
      'hydroponics supplies Little Rock',
      'garden center Central Arkansas',
      'houseplants near me',
      'homebrew supplies Arkansas',
    ],
    canonical: 'https://thenurserie.com',
    ogTitle: 'The Nurserie - Grow With Us',
    ogDescription: 'Plants, hydroponics, and homebrew in Bryant, AR',
    ogImage: 'https://thenurserie.com/og-image.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    jsonLd: generateLocalBusinessSchema(NURSERIE_INFO),
  };
}

/**
 * Generate category page SEO metadata
 */
export function getCategoryPageSEO(category: Category, store: 'crackedgrain' | 'nurserie' = 'crackedgrain'): SEOMetadata {
  const storeName = store === 'crackedgrain' ? 'The Cracked Grain' : 'The Nurserie';
  const baseUrl = store === 'crackedgrain' ? 'https://thecrackedgrain.com' : 'https://thenurserie.com';

  return {
    title: `${category.name} | ${storeName} | Bryant, AR`,
    description: `Shop ${category.name} at ${storeName}. ${category.productCount} products available. Quality supplies for Arkansas hobbyists. Free shipping over $99.`,
    keywords: [
      `${category.name.toLowerCase()} supplies`,
      `${category.name.toLowerCase()} Arkansas`,
      `buy ${category.name.toLowerCase()}`,
    ],
    canonical: `${baseUrl}/shop/${category.slug}`,
    ogTitle: `${category.name} - ${storeName}`,
    ogDescription: `Shop our ${category.name} collection`,
    ogImage: category.imageUrl || `${baseUrl}/og-category.jpg`,
    ogType: 'website',
    jsonLd: generateCollectionSchema(category, baseUrl),
  };
}

/**
 * Generate product page SEO metadata
 */
export function getProductPageSEO(product: Product, store: 'crackedgrain' | 'nurserie' = 'crackedgrain'): SEOMetadata {
  const storeName = store === 'crackedgrain' ? 'The Cracked Grain' : 'The Nurserie';
  const baseUrl = store === 'crackedgrain' ? 'https://thecrackedgrain.com' : 'https://thenurserie.com';
  const price = (product.price / 100).toFixed(2);

  return {
    title: `${product.name} | $${price} | ${storeName}`,
    description: product.shortDescription || product.description.slice(0, 160),
    keywords: [
      product.name.toLowerCase(),
      product.categoryName.toLowerCase(),
      `buy ${product.name.toLowerCase()}`,
    ],
    canonical: `${baseUrl}/shop/${product.slug}`,
    ogTitle: product.name,
    ogDescription: `$${price} - ${product.shortDescription || product.description.slice(0, 100)}`,
    ogImage: product.imageUrl || `${baseUrl}/og-product.jpg`,
    ogType: 'product',
    jsonLd: generateProductSchema(product, baseUrl),
  };
}

// ============================================
// JSON-LD SCHEMA GENERATORS
// ============================================

/**
 * Generate LocalBusiness schema
 */
export function generateLocalBusinessSchema(business: LocalBusinessData): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': business.url,
    name: business.name,
    description: business.description,
    url: business.url,
    telephone: business.telephone,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.addressLocality,
      addressRegion: business.address.addressRegion,
      postalCode: business.address.postalCode,
      addressCountry: business.address.addressCountry,
    },
    geo: business.geo ? {
      '@type': 'GeoCoordinates',
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    } : undefined,
    openingHoursSpecification: business.openingHours?.map(hours => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.split(' ')[0],
      opens: hours.split(' ')[1]?.split('-')[0],
      closes: hours.split(' ')[1]?.split('-')[1],
    })),
    priceRange: business.priceRange,
    image: business.image,
    sameAs: business.sameAs,
  };
}

/**
 * Generate Product schema
 */
export function generateProductSchema(product: Product, baseUrl: string): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: product.imageUrl,
    url: `${baseUrl}/shop/${product.slug}`,
    brand: {
      '@type': 'Brand',
      name: 'The Cracked Grain',
    },
    offers: {
      '@type': 'Offer',
      url: `${baseUrl}/shop/${product.slug}`,
      priceCurrency: 'USD',
      price: (product.price / 100).toFixed(2),
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'The Cracked Grain',
      },
    },
    ...(product.rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviewCount || 0,
      },
    }),
  };
}

/**
 * Generate Collection/Category schema
 */
export function generateCollectionSchema(category: Category, baseUrl: string): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category.name,
    description: category.description || `Shop ${category.name} at The Cracked Grain`,
    url: `${baseUrl}/shop/${category.slug}`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: category.productCount,
      itemListElement: [], // Would be populated with actual products
    },
  };
}

/**
 * Generate Breadcrumb schema
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate FAQ schema (for guides/help pages)
 */
export function generateFAQSchema(
  faqs: Array<{ question: string; answer: string }>
): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// ============================================
// INVISIBLE SEMANTIC LAYER COMPONENT
// ============================================

/**
 * The "Secret Sauce" - Invisible content for Google
 * 
 * This renders real HTML that Google can read,
 * but is visually hidden from users who see your 3D scene.
 * 
 * Usage:
 * ```tsx
 * <InvisibleSEOLayer
 *   products={products}
 *   categories={categories}
 * />
 * ```
 */
export interface InvisibleSEOLayerProps {
  title?: string;
  description?: string;
  products?: Product[];
  categories?: Category[];
  breadcrumbs?: BreadcrumbItem[];
}

export function generateInvisibleSEOHTML(props: InvisibleSEOLayerProps): string {
  const { title, description, products = [], categories = [], breadcrumbs = [] } = props;

  return `
    <div 
      aria-hidden="true" 
      style="position: absolute; left: -9999px; top: -9999px; width: 1px; height: 1px; overflow: hidden;"
    >
      ${title ? `<h1>${title}</h1>` : ''}
      ${description ? `<p>${description}</p>` : ''}
      
      ${breadcrumbs.length > 0 ? `
        <nav aria-label="Breadcrumb">
          <ol>
            ${breadcrumbs.map(b => `<li><a href="${b.url}">${b.name}</a></li>`).join('')}
          </ol>
        </nav>
      ` : ''}
      
      ${categories.length > 0 ? `
        <nav aria-label="Categories">
          <h2>Shop by Category</h2>
          <ul>
            ${categories.map(c => `
              <li>
                <a href="/shop/${c.slug}">${c.name}</a>
                <span>(${c.productCount} products)</span>
              </li>
            `).join('')}
          </ul>
        </nav>
      ` : ''}
      
      ${products.length > 0 ? `
        <section aria-label="Products">
          <h2>Products</h2>
          <ul>
            ${products.map(p => `
              <li>
                <a href="/shop/${p.slug}">
                  <h3>${p.name}</h3>
                  <p>$${(p.price / 100).toFixed(2)}</p>
                  <p>${p.shortDescription || p.description.slice(0, 100)}</p>
                  <span>${p.inStock ? 'In Stock' : 'Out of Stock'}</span>
                </a>
              </li>
            `).join('')}
          </ul>
        </section>
      ` : ''}
    </div>
  `;
}

// ============================================
// SITEMAP GENERATION
// ============================================

export interface SitemapEntry {
  url: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

/**
 * Generate sitemap entries for products and categories
 */
export function generateSitemapEntries(
  products: Product[],
  categories: Category[],
  baseUrl: string
): SitemapEntry[] {
  const entries: SitemapEntry[] = [];
  const today = new Date().toISOString().split('T')[0];

  // Homepage
  entries.push({
    url: baseUrl,
    lastmod: today,
    changefreq: 'daily',
    priority: 1.0,
  });

  // Shop page
  entries.push({
    url: `${baseUrl}/shop`,
    lastmod: today,
    changefreq: 'daily',
    priority: 0.9,
  });

  // Categories
  for (const category of categories) {
    entries.push({
      url: `${baseUrl}/shop/${category.slug}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: 0.8,
    });
  }

  // Products
  for (const product of products) {
    entries.push({
      url: `${baseUrl}/shop/${product.slug}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: 0.7,
    });
  }

  // Static pages
  const staticPages = ['about', 'contact', 'shipping', 'returns'];
  for (const page of staticPages) {
    entries.push({
      url: `${baseUrl}/${page}`,
      lastmod: today,
      changefreq: 'monthly',
      priority: 0.5,
    });
  }

  return entries;
}

/**
 * Generate sitemap XML
 */
export function generateSitemapXML(entries: SitemapEntry[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(entry => `  <url>
    <loc>${entry.url}</loc>
    ${entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : ''}
    ${entry.changefreq ? `<changefreq>${entry.changefreq}</changefreq>` : ''}
    ${entry.priority !== undefined ? `<priority>${entry.priority}</priority>` : ''}
  </url>`).join('\n')}
</urlset>`;
}

/**
 * Generate robots.txt content
 */
export function generateRobotsTxt(baseUrl: string): string {
  return `# robots.txt for ${baseUrl}
User-agent: *
Allow: /

# Sitemaps
Sitemap: ${baseUrl}/sitemap.xml

# Disallow admin/private areas
Disallow: /api/
Disallow: /admin/
Disallow: /_next/
`;
}
