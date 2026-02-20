import { getProductById, getAllProducts } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';

/**
 * 🔴 SERVER-SIDE RENDERING (SSR) - PRODUCT DETAIL PAGE
 * dengan Related Products & Recently Viewed
 */

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return {
      title: 'Produk Tidak Ditemukan',
      description: 'Produk yang Anda cari tidak ada',
    };
  }

  return {
    title: `${product.title} - NextStore Explorer`,
    description: product.description?.substring(0, 160),
  };
}

async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  // Fetch all products untuk related products
  const allProducts = await getAllProducts();

  // Get related products (same category, limit 4)
  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 dark:text-gray-400">
        <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 underline">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800 dark:text-white font-semibold">Product Detail</span>
      </nav>

      {/* Info Box - SSR Explanation */}
      <div className="bg-red-50 dark:bg-red-900 border-l-4 border-red-500 dark:border-red-400 p-4 rounded">
        <p className="text-red-800 dark:text-red-200 font-semibold">📌 Info Teknis (SSR):</p>
        <ul className="text-red-700 dark:text-red-300 text-sm mt-2 space-y-1 ml-4">
          <li>
            ✓ Halaman ini <strong>di-render saat USER mengakses</strong> (per request)
          </li>
          <li>✓ Data produk di-fetch dari server setiap kali halaman dibuka</li>
          <li>✓ Data selalu FRESH dan real-time</li>
          <li>✓ Cocok untuk data dinamis yang sering berubah</li>
          <li>✓ Pesan ini hanya tampil di browser, tidak di-cache</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 grid md:grid-cols-2 gap-8">
        {/* Left - Product Image */}
        <div className="flex flex-col justify-center items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-8">
          {product.image ? (
            <div className="relative w-full h-96">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain"
                priority
              />
            </div>
          ) : (
            <div className="w-full h-96 flex items-center justify-center text-gray-400 dark:text-gray-600">
              Gambar tidak tersedia
            </div>
          )}
        </div>

        {/* Right - Product Info */}
        <div className="space-y-6">
          {/* Category Badge */}
          <div>
            <span className="inline-block text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900 px-4 py-1 rounded-full capitalize">
              {product.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{product.title}</h1>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < Math.round(product.rating.rate)
                        ? 'text-yellow-400'
                        : 'text-gray-300 dark:text-gray-600'
                    }
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-gray-600 dark:text-gray-400">
                {product.rating.rate} dari 5 ({product.rating.count} reviews)
              </span>
            </div>
          )}

          {/* Price */}
          <div className="border-t dark:border-gray-700 border-b py-6 space-y-2">
            <p className="text-gray-600 dark:text-gray-400 text-sm">Harga</p>
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">
              ${product.price?.toFixed(2)}
            </p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Deskripsi</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{product.description}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button className="flex-1 bg-green-500 dark:bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-600 dark:hover:bg-green-700 transition-colors">
              🛒 Add to Cart
            </button>
            <button className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white py-3 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
              ❤️ Wishlist
            </button>
          </div>

          {/* Back Button */}
          <Link
            href="/"
            className="block text-center bg-blue-500 dark:bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors"
          >
            ← Kembali ke Katalog
          </Link>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            🔗 Produk Terkait ({relatedProducts.length})
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Produk lain dari kategori "{product.category}"
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}

      {/* Additional Info Box */}
      <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg space-y-4">
        <h3 className="font-bold text-gray-800 dark:text-white">
          🔍 Perbandingan SSG vs SSR vs CSR dalam Aplikasi Ini:
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-green-50 dark:bg-green-900 p-4 rounded border-l-4 border-green-500">
            <p className="font-semibold text-green-800 dark:text-green-200">SSG (Homepage)</p>
            <ul className="text-green-700 dark:text-green-300 text-xs mt-2 space-y-1">
              <li>✓ Built saat build time</li>
              <li>✓ Ultra cepat</li>
              <li>✓ Data static</li>
              <li>✓ Revalidate 1 jam</li>
            </ul>
          </div>
          <div className="bg-red-50 dark:bg-red-900 p-4 rounded border-l-4 border-red-500">
            <p className="font-semibold text-red-800 dark:text-red-200">SSR (Halaman ini)</p>
            <ul className="text-red-700 dark:text-red-300 text-xs mt-2 space-y-1">
              <li>✓ Rendered per request</li>
              <li>✓ Data selalu fresh</li>
              <li>✓ Lebih lambat</li>
              <li>✓ Cocok data dinamis</li>
            </ul>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900 p-4 rounded border-l-4 border-orange-500">
            <p className="font-semibold text-orange-800 dark:text-orange-200">CSR (Search & Filter)</p>
            <ul className="text-orange-700 dark:text-orange-300 text-xs mt-2 space-y-1">
              <li>✓ Rendered di browser</li>
              <li>✓ Interaktif tanpa reload</li>
              <li>✓ useState & useEffect</li>
              <li>✓ User experience terbaik</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;

export const dynamic = 'force-dynamic'; // Pure SSR
