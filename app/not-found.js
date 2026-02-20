import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center space-y-6">
      <div className="text-6xl font-bold text-gray-300">404</div>
      <h1 className="text-3xl font-bold text-gray-800">Halaman Tidak Ditemukan</h1>
      <p className="text-gray-600 max-w-md">
        Maaf, halaman atau produk yang Anda cari tidak ada dalam sistem kami.
      </p>
      <Link
        href="/"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Kembali ke Home
      </Link>
    </div>
  );
}
