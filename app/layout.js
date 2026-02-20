import './globals.css';
import Navbar from '@/components/Navbar';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'Trifting Store - Product Catalog',
  description:
    'Aplikasi katalog produk menggunakan Next.js dengan SSG, SSR, dan CSR',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          reverseOrder={false}
          gutter={8}
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              style: {
                background: '#10b981',
              },
            },
            error: {
              style: {
                background: '#ef4444',
              },
            },
          }}
        />

        {/* Wrap seluruh aplikasi dengan providers */}
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            <main className="max-w-6xl mx-auto px-4 py-8">
              {children}
            </main>
            <footer className="bg-gray-800 dark:bg-gray-950 text-white py-8 mt-12">
              <div className="max-w-6xl mx-auto px-4 text-center">
                <p>
                  Trifting Store - copyright &copy; 2026. Dibuat oleh Subagas Herlambang.
                </p>
              </div>
            </footer>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
