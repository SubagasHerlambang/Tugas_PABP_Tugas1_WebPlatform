import { getAllProducts } from '@/lib/api';
import SearchBar from '@/components/SearchBar';

/**
 * 🔵 STATIC SITE GENERATION (SSG) - HOMEPAGE
 *
 * Penjelasan:
 * - Halaman "/" direnderer saat BUILD TIME (bukan saat request)
 * - Data diambil menggunakan: next: { revalidate: 3600 } di api.js
 * - Ini adalah Incremental Static Regeneration (ISR)
 * - HTML statis di-cache oleh CDN
 * - Setiap 3600 detik (1 jam), halaman di-regenerate dengan data terbaru
 * - KEUNTUNGAN: Super cepat, user dapat HTML yang sudah jadi dari performa sisi server
 * - KEKURANGAN: Data tidak real-time, perlu waktu tunggu sampai revalidate
 *
 * Berbeda dengan halaman detail produk yang menggunakan SSR
 */
export const revalidate = 3600; // ISR - revalidate setiap 1 jam

async function HomePage() {
  // Fetch data produk saat BUILD TIME
  const products = await getAllProducts();

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8 text-center">
        <h1 className="text-4xl font-bold mb-2"> Trifting Store</h1>
        <p className="text-lg opacity-90">Jelajahi ribuan produk yang tersedia di toko online kami</p>
      </div>

      {/* Main Content */}
      <div>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          🔍 Cari & Filter Produk Yang Anda Inginkan
        </h2>

        {/* SearchBar Component dengan CSR */}
        <SearchBar />
      </div>

      {/* Optional: promotional or helpful features could go here */}
    </div>
  );
}

export default HomePage;
