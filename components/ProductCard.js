'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import toast from 'react-hot-toast';

/**
 * Komponen ProductCard
 * Menampilkan kartu produk dengan gambar, judul, harga, dan tombol
 */
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`✅ ${product.title.substring(0, 30)}... ditambahkan ke cart!`, {
      duration: 2000,
      position: 'bottom-right',
    });
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast.success('❤️ Dihapus dari wishlist', {
        duration: 1500,
        position: 'bottom-right',
      });
    } else {
      addToWishlist(product);
      toast.success('❤️ Ditambahkan ke wishlist', {
        duration: 1500,
        position: 'bottom-right',
      });
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Image Container */}
      <div className="relative w-full h-48 bg-gradient-to-b from-white/60 to-gray-100 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center">
        {product.image && (
          <Image
            src={product.image}
            alt={product.title}
            width={200}
            height={200}
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
            priority={false}
          />
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all shadow-md border ${
            inWishlist
              ? 'bg-red-500 text-white border-red-400'
              : 'bg-white/90 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-red-500 hover:text-white'
          }`}
          title={inWishlist ? 'Hapus dari wishlist' : 'Tambah ke wishlist'}
        >
          ❤️
        </button>
      </div>

      {/* Content Container */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Category Badge */}
        {product.category && (
          <span className="inline-block w-fit text-xs font-semibold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900 px-3 py-1 rounded-full mb-2 capitalize">
            {product.category}
          </span>
        )}

        {/* Title - maksimal 2 baris */}
        <h3 className="font-semibold text-gray-800 dark:text-white line-clamp-2 mb-2 flex-grow">
          {product.title}
        </h3>

        {/* Description - maksimal 3 baris */}
        {product.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-3">
            {product.description}
          </p>
        )}

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-2 mb-3">
            <span className="text-yellow-500 text-sm">★</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>
        )}

        {/* Price & Button Container */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
          {/* Price */}
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-green-600 dark:text-green-400">
              ${product.price?.toFixed(2)}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            {/* View Detail Button */}
            <Link
              href={`/products/${product.id}`}
              className="px-3 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:opacity-95 transition-all text-sm shadow-sm"
            >
              Detail
            </Link>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="px-3 py-2 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl hover:opacity-95 transition-all text-sm shadow-sm"
            >
              🛒
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
