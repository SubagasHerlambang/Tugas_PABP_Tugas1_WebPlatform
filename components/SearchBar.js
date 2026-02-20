'use client';

import { useState, useEffect } from 'react';
import { getCategories, getProductsByCategory, getAllProducts } from '@/lib/api';
import ProductCard from './ProductCard';
import { ProductGridSkeleton } from './Skeleton';

/**
 * Komponen SearchBar dengan Filter Kategori, Sorting, dan Price Range
 * Ini adalah contoh CLIENT-SIDE RENDERING (CSR)
 */
export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sorting state
  const [sortBy, setSortBy] = useState('default');

  // Price range filter
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [maxPrice, setMaxPrice] = useState(1000);

  // Effect 1: Fetch kategori saat komponen mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        setError('Gagal mengambil data kategori');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Effect 2: Fetch semua produk saat pertama kali
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const data = await getAllProducts();
        setAllProducts(data);
        setFilteredProducts(data);
        
        // Set max price dari data
        const prices = data.map(p => p.price);
        const max = Math.ceil(Math.max(...prices));
        setMaxPrice(max);
        setPriceRange([0, max]);
      } catch (err) {
        setError('Gagal mengambil data produk');
        console.error(err);
      }
    };

    fetchAllProducts();
  }, []);

  // Effect 3: Handle filter kategori, search, price range, dan sorting
  useEffect(() => {
    const applyFilters = async () => {
      setIsLoading(true);
      setError(null);

      try {
        let products = allProducts;

        // Filter berdasarkan kategori
        if (selectedCategory !== 'all') {
          products = await getProductsByCategory(selectedCategory);
        }

        // Filter berdasarkan search term
        if (searchTerm.trim()) {
          products = products.filter(product =>
            product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }

        // Filter berdasarkan price range
        products = products.filter(product =>
          product.price >= priceRange[0] && product.price <= priceRange[1]
        );

        // Sorting
        const sorted = [...products].sort((a, b) => {
          switch (sortBy) {
            case 'price_asc':
              return a.price - b.price;
            case 'price_desc':
              return b.price - a.price;
            case 'rating':
              return (b.rating?.rate || 0) - (a.rating?.rate || 0);
            case 'newest':
              return b.id - a.id;
            default:
              return 0;
          }
        });

        setFilteredProducts(sorted);
      } catch (err) {
        setError('Gagal memfilter produk');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce search
    const searchTimeout = setTimeout(() => {
      applyFilters();
    }, 300);

    return () => clearTimeout(searchTimeout);
  }, [searchTerm, selectedCategory, priceRange, sortBy, allProducts]);

  return (
    <div className="w-full space-y-6">
      {/* Search & Filter Section */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        {/* Search Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            🔍 Cari Produk
          </label>
          <input
            type="text"
            placeholder="Ketik nama produk atau deskripsi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Sorting */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            ⬆️⬇️ Urutkan Produk
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'default', label: 'Default' },
              { value: 'price_asc', label: 'Harga: Terendah' },
              { value: 'price_desc', label: 'Harga: Tertinggi' },
              { value: 'rating', label: 'Rating Tertinggi' },
              { value: 'newest', label: 'Terbaru' },
            ].map(option => (
              <button
                key={option.value}
                onClick={() => setSortBy(option.value)}
                className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                  sortBy === option.value
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            💰 Filter Harga: ${priceRange[0].toFixed(0)} - ${priceRange[1].toFixed(0)}
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0"
              max={maxPrice}
              value={priceRange[0]}
              onChange={(e) => {
                const newMin = Math.min(Number(e.target.value), priceRange[1]);
                setPriceRange([newMin, priceRange[1]]);
              }}
              className="flex-1"
            />
            <input
              type="range"
              min="0"
              max={maxPrice}
              value={priceRange[1]}
              onChange={(e) => {
                const newMax = Math.max(Number(e.target.value), priceRange[0]);
                setPriceRange([priceRange[0], newMax]);
              }}
              className="flex-1"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            📂 Filter Kategori
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Semua
            </button>

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && <ProductGridSkeleton count={6} />}

      {/* Error State */}
      {error && !isLoading && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded">
          ⚠️ {error}
        </div>
      )}

      {/* Products Grid */}
      {!isLoading && !error && filteredProducts.length > 0 && (
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Menampilkan {filteredProducts.length} produk
            {selectedCategory !== 'all' && ` dari kategori "${selectedCategory}"`}
            {searchTerm && ` yang sesuai dengan "${searchTerm}"`}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* No Results State */}
      {!isLoading && !error && filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Tidak ada produk yang ditemukan 😞
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setPriceRange([0, maxPrice]);
              setSortBy('default');
            }}
            className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}
