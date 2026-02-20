'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import DarkModeToggle from './DarkModeToggle';
import { useState } from 'react';

/**
 * Komponen Navbar
 * Menampilkan navigasi, cart badge, dan wishlist badge
 */
export default function Navbar() {
  const { getTotalItems, cart, clearCart, getTotalPrice } = useCart();
  const { getTotalWishlist, wishlist } = useWishlist();
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);

  const totalItems = getTotalItems();
  const totalWishlist = getTotalWishlist();
  const totalPrice = getTotalPrice();

  return (
    <>
      <nav className="backdrop-blur-md bg-white/30 dark:bg-gray-900/60 text-white shadow-sm border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 text-2xl font-extrabold text-gray-900 dark:text-white hover:opacity-90 transition-opacity"
          >
            <span className="text-lg">Trifting</span>
            <span className="text-sm text-gray-500 dark:text-gray-300 font-medium">Store</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-blue-100 transition-colors">
              Home
            </Link>
            <Link href="/products/1" className="hover:text-blue-100 transition-colors">
              Sample Product
            </Link>
          </div>

          {/* Right Side - Dark Mode & Wishlist & Cart */}
          <div className="flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <DarkModeToggle />

            {/* Wishlist Icon */}
            <div className="relative">
              <button
                onClick={() => setShowWishlist(!showWishlist)}
                className="relative flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
                title="Wishlist"
              >
                <span className="text-xl">❤️</span>
                <span>Wishlist</span>

                {/* Wishlist Badge */}
                {totalWishlist > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                    {totalWishlist}
                  </span>
                )}
              </button>

              {/* Wishlist Dropdown */}
              {showWishlist && (
                <WishlistDropdown
                  wishlist={wishlist}
                  onClose={() => setShowWishlist(false)}
                />
              )}
            </div>

            {/* Cart Icon Button */}
            <div className="relative">
              <button
                onClick={() => setShowCart(!showCart)}
                className="relative flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
                title="Shopping Cart"
              >
                <span className="text-xl">🛒</span>
                <span>Cart</span>

                {/* Cart Badge */}
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Cart Dropdown */}
              {showCart && (
                <CartDropdown
                  cart={cart}
                  totalPrice={totalPrice}
                  onClose={() => setShowCart(false)}
                  onClearCart={clearCart}
                />
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

/**
 * Komponen Wishlist Dropdown
 */
function WishlistDropdown({ wishlist, onClose }) {
  return (
    <div className="absolute right-0 top-full mt-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-lg shadow-xl z-50 w-80 max-h-96 overflow-y-auto">
      {/* Header */}
      <div className="bg-red-600 text-white p-4 font-semibold rounded-t-lg">
        ❤️ Your Wishlist
      </div>

      {/* Items */}
      {wishlist.length === 0 ? (
        <div className="p-8 text-center">
          <p className="text-gray-500 dark:text-gray-400">Your wishlist is empty</p>
        </div>
      ) : (
        <div>
          <div className="divide-y dark:divide-gray-700 max-h-60 overflow-y-auto">
            {wishlist.map((item) => (
              <div key={item.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700">
                <p className="text-sm font-medium">{item.title.substring(0, 50)}...</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  ${item.price}
                </p>
              </div>
            ))}
          </div>

          {/* Total & Actions */}
          <div className="border-t dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-700 rounded-b-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              ({wishlist.length} items)
            </p>
            <button
              onClick={onClose}
              className="w-full bg-blue-500 dark:bg-blue-600 text-white py-2 rounded hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Komponen Cart Dropdown
 */
function CartDropdown({ cart, totalPrice, onClose, onClearCart }) {
  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  return (
    <div className="absolute right-0 top-full mt-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-lg shadow-xl z-50 w-96 max-h-96 overflow-y-auto">
      {/* Header */}
      <div className="bg-blue-600 dark:bg-blue-700 text-white p-4 font-semibold rounded-t-lg">
        Your Shopping Cart
      </div>

      {/* Cart Items */}
      {cart.length === 0 ? (
        <div className="p-8 text-center">
          <p className="text-gray-500 dark:text-gray-400">Your cart is empty</p>
        </div>
      ) : (
        <div>
          <div className="divide-y dark:divide-gray-700 max-h-60 overflow-y-auto">
            {cart.map((item) => (
              <div key={item.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700">
                <div className="flex gap-3">
                  <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded flex-shrink-0">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-contain p-1"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {item.title.substring(0, 40)}...
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      ${item.price}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <p className="font-semibold text-green-600 dark:text-green-400">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <div className="flex gap-1">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs hover:bg-gray-300 dark:hover:bg-gray-600"
                      >
                        -
                      </button>
                      <span className="px-2 py-1 text-xs">{item.quantity}</span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs hover:bg-gray-300 dark:hover:bg-gray-600"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 text-xs font-bold ml-2"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Total & Actions */}
          <div className="border-t dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-700 rounded-b-lg">
            <div className="flex justify-between items-center mb-4 font-semibold">
              <span>Total:</span>
              <span className="text-green-600 dark:text-green-400 text-lg">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <div className="space-y-2">
              <Link href="/checkout" className="block w-full text-center bg-emerald-500 dark:bg-emerald-600 text-white py-2 rounded hover:opacity-95 transition-colors text-sm font-medium">
                Checkout
              </Link>
              <button
                onClick={onClearCart}
                className="w-full bg-red-500 dark:bg-red-600 text-white py-2 rounded hover:bg-red-600 dark:hover:bg-red-700 transition-colors text-sm font-medium"
              >
                Clear Cart
              </button>
              <button
                onClick={onClose}
                className="w-full bg-blue-500 dark:bg-blue-600 text-white py-2 rounded hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
