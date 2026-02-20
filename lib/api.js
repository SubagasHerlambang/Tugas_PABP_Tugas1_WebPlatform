// API utility untuk fetch data dari FakeStore API
const API_BASE_URL = 'https://fakestoreapi.com';

// Local mock fallback used when the remote API is unreachable (development)
import mockProducts from '@/data/mockProducts.json';

/**
 * Fetch semua produk dari API
 * Digunakan untuk halaman homepage (SSG)
 */
export async function getAllProducts() {
  try {
    const res = await fetch(`${API_BASE_URL}/products`, {
      // revalidate: 3600 untuk ISR (Incremental Static Regeneration) dari homepage
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }

    return await res.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    // fallback to local mock data so development works offline
    return mockProducts;
  }
}

/**
 * Fetch detail produk berdasarkan ID
 * Digunakan untuk halaman produk detail (SSR)
 */
export async function getProductById(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      // cache: 'no-store' untuk SSR - data selalu fresh setiap request
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch product ${id}`);
    }

    return await res.json();
  } catch (error) {
    console.error('Error fetching product detail:', error);
    // fallback: try find in mock by id
    const pid = Number(id);
    const found = mockProducts.find((p) => Number(p.id) === pid);
    return found || null;
  }
}

/**
 * Fetch semua kategori produk
 * Digunakan untuk filter kategori
 */
export async function getCategories() {
  try {
    const res = await fetch(`${API_BASE_URL}/products/categories`);

    if (!res.ok) {
      throw new Error('Failed to fetch categories');
    }

    return await res.json();
  } catch (error) {
    console.error('Error fetching categories:', error);
    // derive categories from mock data
    return Array.from(new Set(mockProducts.map((p) => p.category)));
  }
}

/**
 * Fetch produk berdasarkan kategori
 * Digunakan untuk filter kategori di client side (CSR)
 */
export async function getProductsByCategory(category) {
  try {
    const res = await fetch(`${API_BASE_URL}/products/category/${category}`);

    if (!res.ok) {
      throw new Error(`Failed to fetch products for category ${category}`);
    }

    return await res.json();
  } catch (error) {
    console.error('Error fetching products by category:', error);
    return mockProducts.filter((p) => p.category === category);
  }
}

/**
 * Search produk berdasarkan keyword dari client side
 * Sederhana - bisa menggunakan getAllProducts() dan filter di client
 */
export async function searchProducts(searchTerm) {
  try {
    const products = await getAllProducts();
    
    return products.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
}
