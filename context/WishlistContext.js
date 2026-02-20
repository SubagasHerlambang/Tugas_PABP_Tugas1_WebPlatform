'use client';

import { createContext, useState, useContext, useEffect } from 'react';

// Buat context untuk wishlist
const WishlistContext = createContext();

/**
 * WishlistProvider wrapper component
 * Tempat state wishlist dikelola secara global
 * Disimpan ke localStorage agar persist
 */
export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load dari localStorage saat mount
  useEffect(() => {
    const saved = localStorage.getItem('wishlist');
    if (saved) {
      try {
        setWishlist(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading wishlist:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save ke localStorage saat wishlist berubah
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }
  }, [wishlist, isLoaded]);

  /**
   * Tambah produk ke wishlist
   */
  const addToWishlist = (product) => {
    setWishlist(prevWishlist => {
      const exists = prevWishlist.find(item => item.id === product.id);
      if (exists) {
        return prevWishlist; // Sudah ada, jangan tambah lagi
      }
      return [...prevWishlist, product];
    });
  };

  /**
   * Hapus produk dari wishlist
   */
  const removeFromWishlist = (productId) => {
    setWishlist(prevWishlist =>
      prevWishlist.filter(item => item.id !== productId)
    );
  };

  /**
   * Check apakah produk sudah di-wishlist
   */
  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  /**
   * Hitung total wishlist items
   */
  const getTotalWishlist = () => {
    return wishlist.length;
  };

  /**
   * Clear semua wishlist
   */
  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        getTotalWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

/**
 * Custom hook untuk menggunakan context wishlist
 * Gunakan: const { wishlist, addToWishlist } = useWishlist();
 */
export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error('useWishlist harus digunakan di dalam WishlistProvider');
  }

  return context;
}
