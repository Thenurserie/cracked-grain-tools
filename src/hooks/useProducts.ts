/**
 * useProducts Hook
 * Fetch and manage products from Odoo backend
 * 
 * The Cracked Grain / The Nurserie - Bryant, AR
 */

import { useState, useEffect, useCallback, useMemo } from 'react';

// ============================================
// TYPES
// ============================================

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number; // In cents
  compareAtPrice?: number;
  description: string;
  shortDescription?: string;
  sku?: string;
  barcode?: string;
  imageUrl?: string;
  images?: string[];
  categoryId: number;
  categoryName: string;
  categoryPath?: string[];
  inStock: boolean;
  stockQuantity: number;
  weight?: number;
  tags?: string[];
  featured?: boolean;
  onSale?: boolean;
  isNew?: boolean;
  rating?: number;
  reviewCount?: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  parentId?: number;
  parentName?: string;
  children?: Category[];
  productCount: number;
  imageUrl?: string;
  description?: string;
}

export interface ProductFilters {
  categoryId?: number;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  featured?: boolean;
  onSale?: boolean;
  tags?: string[];
}

export interface ProductSort {
  field: 'name' | 'price' | 'date' | 'popularity' | 'rating';
  direction: 'asc' | 'desc';
}

export interface UseProductsOptions {
  filters?: ProductFilters;
  sort?: ProductSort;
  limit?: number;
  offset?: number;
  autoFetch?: boolean;
}

export interface UseProductsReturn {
  // Data
  products: Product[];
  categories: Category[];
  totalCount: number;
  hasMore: boolean;
  
  // State
  loading: boolean;
  error: string | null;
  
  // Actions
  fetchProducts: (options?: UseProductsOptions) => Promise<void>;
  fetchProduct: (id: number) => Promise<Product | null>;
  fetchProductBySlug: (slug: string) => Promise<Product | null>;
  fetchCategories: () => Promise<void>;
  searchProducts: (query: string) => Promise<Product[]>;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
  
  // Filters
  setFilters: (filters: ProductFilters) => void;
  setSort: (sort: ProductSort) => void;
  clearFilters: () => void;
}

// ============================================
// CONSTANTS
// ============================================

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '/api';
const DEFAULT_LIMIT = 24;

// ============================================
// HELPER FUNCTIONS
// ============================================

function createSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function formatImageUrl(base64: string | false | null): string | undefined {
  if (!base64) return undefined;
  if (base64.startsWith('http')) return base64;
  return `data:image/png;base64,${base64}`;
}

// ============================================
// HOOK IMPLEMENTATION
// ============================================

export function useProducts(options: UseProductsOptions = {}): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<ProductFilters>(options.filters || {});
  const [sort, setSort] = useState<ProductSort>(options.sort || { field: 'name', direction: 'asc' });
  const [offset, setOffset] = useState(options.offset || 0);
  const limit = options.limit || DEFAULT_LIMIT;

  const hasMore = useMemo(() => {
    return products.length < totalCount;
  }, [products.length, totalCount]);

  // ============================================
  // FETCH PRODUCTS
  // ============================================

  const fetchProducts = useCallback(async (fetchOptions?: UseProductsOptions) => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      
      const currentFilters = fetchOptions?.filters || filters;
      const currentSort = fetchOptions?.sort || sort;
      const currentOffset = fetchOptions?.offset ?? offset;
      const currentLimit = fetchOptions?.limit ?? limit;

      if (currentFilters.categoryId) {
        params.set('categoryId', String(currentFilters.categoryId));
      }
      if (currentFilters.search) {
        params.set('search', currentFilters.search);
      }
      if (currentFilters.minPrice !== undefined) {
        params.set('minPrice', String(currentFilters.minPrice));
      }
      if (currentFilters.maxPrice !== undefined) {
        params.set('maxPrice', String(currentFilters.maxPrice));
      }
      if (currentFilters.inStock) {
        params.set('inStock', 'true');
      }
      if (currentFilters.featured) {
        params.set('featured', 'true');
      }
      if (currentFilters.onSale) {
        params.set('onSale', 'true');
      }
      
      params.set('sort', currentSort.field);
      params.set('order', currentSort.direction);
      params.set('limit', String(currentLimit));
      params.set('offset', String(currentOffset));

      const response = await fetch(`${API_BASE}/products?${params}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const data = await response.json();
      
      // Map Odoo response to Product interface
      const mappedProducts: Product[] = data.products.map((p: any) => ({
        id: p.id,
        name: p.name,
        slug: p.slug || createSlug(p.name),
        price: Math.round(p.listPrice * 100), // Convert to cents
        compareAtPrice: p.compareAtPrice ? Math.round(p.compareAtPrice * 100) : undefined,
        description: p.descriptionSale || p.description || '',
        shortDescription: p.shortDescription,
        sku: p.defaultCode || undefined,
        barcode: p.barcode || undefined,
        imageUrl: formatImageUrl(p.image1920),
        images: p.images?.map(formatImageUrl).filter(Boolean),
        categoryId: p.categoryId?.[0] || 0,
        categoryName: p.categoryId?.[1] || 'Uncategorized',
        categoryPath: p.categoryPath,
        inStock: p.qtyAvailable > 0,
        stockQuantity: p.qtyAvailable || 0,
        weight: p.weight,
        tags: p.tags,
        featured: p.featured,
        onSale: p.compareAtPrice && p.listPrice < p.compareAtPrice,
        isNew: p.isNew,
        rating: p.rating,
        reviewCount: p.reviewCount,
      }));

      if (currentOffset === 0) {
        setProducts(mappedProducts);
      } else {
        setProducts(prev => [...prev, ...mappedProducts]);
      }
      
      setTotalCount(data.totalCount || mappedProducts.length);
      setOffset(currentOffset + mappedProducts.length);
    } catch (err: any) {
      setError(err.message || 'Failed to load products');
      console.error('Fetch products error:', err);
    } finally {
      setLoading(false);
    }
  }, [filters, sort, offset, limit]);

  // ============================================
  // FETCH SINGLE PRODUCT
  // ============================================

  const fetchProduct = useCallback(async (id: number): Promise<Product | null> => {
    try {
      const response = await fetch(`${API_BASE}/products/${id}`);
      
      if (!response.ok) {
        if (response.status === 404) return null;
        throw new Error('Failed to fetch product');
      }

      const p = await response.json();
      
      return {
        id: p.id,
        name: p.name,
        slug: p.slug || createSlug(p.name),
        price: Math.round(p.listPrice * 100),
        compareAtPrice: p.compareAtPrice ? Math.round(p.compareAtPrice * 100) : undefined,
        description: p.descriptionSale || p.description || '',
        shortDescription: p.shortDescription,
        sku: p.defaultCode || undefined,
        barcode: p.barcode || undefined,
        imageUrl: formatImageUrl(p.image1920),
        images: p.images?.map(formatImageUrl).filter(Boolean),
        categoryId: p.categoryId?.[0] || 0,
        categoryName: p.categoryId?.[1] || 'Uncategorized',
        categoryPath: p.categoryPath,
        inStock: p.qtyAvailable > 0,
        stockQuantity: p.qtyAvailable || 0,
        weight: p.weight,
        tags: p.tags,
        featured: p.featured,
        onSale: p.compareAtPrice && p.listPrice < p.compareAtPrice,
        isNew: p.isNew,
        rating: p.rating,
        reviewCount: p.reviewCount,
      };
    } catch (err) {
      console.error('Fetch product error:', err);
      return null;
    }
  }, []);

  const fetchProductBySlug = useCallback(async (slug: string): Promise<Product | null> => {
    try {
      const response = await fetch(`${API_BASE}/products/slug/${slug}`);
      
      if (!response.ok) {
        if (response.status === 404) return null;
        throw new Error('Failed to fetch product');
      }

      const p = await response.json();
      
      return {
        id: p.id,
        name: p.name,
        slug: p.slug || createSlug(p.name),
        price: Math.round(p.listPrice * 100),
        compareAtPrice: p.compareAtPrice ? Math.round(p.compareAtPrice * 100) : undefined,
        description: p.descriptionSale || p.description || '',
        shortDescription: p.shortDescription,
        sku: p.defaultCode || undefined,
        barcode: p.barcode || undefined,
        imageUrl: formatImageUrl(p.image1920),
        images: p.images?.map(formatImageUrl).filter(Boolean),
        categoryId: p.categoryId?.[0] || 0,
        categoryName: p.categoryId?.[1] || 'Uncategorized',
        categoryPath: p.categoryPath,
        inStock: p.qtyAvailable > 0,
        stockQuantity: p.qtyAvailable || 0,
        weight: p.weight,
        tags: p.tags,
        featured: p.featured,
        onSale: p.compareAtPrice && p.listPrice < p.compareAtPrice,
        isNew: p.isNew,
        rating: p.rating,
        reviewCount: p.reviewCount,
      };
    } catch (err) {
      console.error('Fetch product by slug error:', err);
      return null;
    }
  }, []);

  // ============================================
  // FETCH CATEGORIES
  // ============================================

  const fetchCategories = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/categories`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }

      const data = await response.json();
      
      const mappedCategories: Category[] = data.map((c: any) => ({
        id: c.id,
        name: c.name,
        slug: c.slug || createSlug(c.name),
        parentId: c.parentId?.[0],
        parentName: c.parentId?.[1],
        children: [], // Will be populated if needed
        productCount: c.productCount || 0,
        imageUrl: formatImageUrl(c.image),
        description: c.description,
      }));

      setCategories(mappedCategories);
    } catch (err) {
      console.error('Fetch categories error:', err);
    }
  }, []);

  // ============================================
  // SEARCH
  // ============================================

  const searchProducts = useCallback(async (query: string): Promise<Product[]> => {
    if (!query.trim()) return [];

    try {
      const params = new URLSearchParams({
        search: query,
        limit: '10',
      });

      const response = await fetch(`${API_BASE}/products?${params}`);
      
      if (!response.ok) {
        throw new Error('Search failed');
      }

      const data = await response.json();
      
      return data.products.map((p: any) => ({
        id: p.id,
        name: p.name,
        slug: p.slug || createSlug(p.name),
        price: Math.round(p.listPrice * 100),
        description: p.descriptionSale || '',
        imageUrl: formatImageUrl(p.image1920),
        categoryId: p.categoryId?.[0] || 0,
        categoryName: p.categoryId?.[1] || 'Uncategorized',
        inStock: p.qtyAvailable > 0,
        stockQuantity: p.qtyAvailable || 0,
      }));
    } catch (err) {
      console.error('Search error:', err);
      return [];
    }
  }, []);

  // ============================================
  // PAGINATION
  // ============================================

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    await fetchProducts({ offset });
  }, [loading, hasMore, fetchProducts, offset]);

  // ============================================
  // REFRESH
  // ============================================

  const refresh = useCallback(async () => {
    setOffset(0);
    await fetchProducts({ offset: 0 });
  }, [fetchProducts]);

  // ============================================
  // FILTER MANAGEMENT
  // ============================================

  const handleSetFilters = useCallback((newFilters: ProductFilters) => {
    setFilters(newFilters);
    setOffset(0);
  }, []);

  const handleSetSort = useCallback((newSort: ProductSort) => {
    setSort(newSort);
    setOffset(0);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
    setOffset(0);
  }, []);

  // ============================================
  // AUTO-FETCH ON MOUNT
  // ============================================

  useEffect(() => {
    if (options.autoFetch !== false) {
      fetchProducts({ offset: 0 });
      fetchCategories();
    }
  }, []);

  // Re-fetch when filters or sort change
  useEffect(() => {
    if (options.autoFetch !== false) {
      fetchProducts({ offset: 0 });
    }
  }, [filters, sort]);

  // ============================================
  // RETURN
  // ============================================

  return {
    // Data
    products,
    categories,
    totalCount,
    hasMore,
    
    // State
    loading,
    error,
    
    // Actions
    fetchProducts,
    fetchProduct,
    fetchProductBySlug,
    fetchCategories,
    searchProducts,
    loadMore,
    refresh,
    
    // Filters
    setFilters: handleSetFilters,
    setSort: handleSetSort,
    clearFilters,
  };
}

export default useProducts;
