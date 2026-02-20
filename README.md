# 📦 NextStore Explorer

Aplikasi web sederhana untuk menampilkan katalog produk menggunakan **Next.js App Router** dengan implementasi **SSG, SSR, dan CSR**.

Ini adalah tugas mata kuliah **Pengembangan Aplikasi Berbasis Platform (PABP)**.

---

## 📋 Daftar Isi

1. [Fitur Utama](#fitur-utama)
2. [Spesifikasi Teknis](#spesifikasi-teknis)
3. [Struktur Folder](#struktur-folder)
4. [Cara Menjalankan](#cara-menjalankan)
5. [Penjelasan SSG, SSR, CSR](#penjelasan-ssg-ssr-csr)
6. [Struktur Kode & Component](#struktur-kode--component)

---

## ✨ Fitur Utama

✅ **Halaman Homepage (SSG)**
- Menampilkan daftar semua produk
- Di-render saat BUILD TIME
- Data di-cache dengan ISR (Incremental Static Regeneration)
- Super cepat untuk user

✅ **Halaman Detail Produk (SSR)**
- Tampilkan detail produk berdasarkan ID
- Di-render PER REQUEST di server
- Data selalu fresh dan real-time
- Akses: `/products/1`, `/products/2`, dll

✅ **Fitur Search & Filter (CSR)**
- Search produk berdasarkan judul atau deskripsi
- Filter berdasarkan kategori
- Semua interaksi terjadi di browser
- Tidak ada reload halaman

✅ **State Management**
- `useState` untuk search, filter, loading
- `Context API` untuk shopping cart global
- Cart badge di Navbar menampilkan total item

✅ **Features Tambahan**
- 🖼️ Image optimization dengan `next/image`
- 📱 Responsive design (mobile, tablet, desktop)
- ⚠️ Error handling untuk API errors
- ⏳ Loading indicator saat fetch data
- 🎨 Styling modern dengan Tailwind CSS
- 📦 Komponen modular dan reusable

---

## 🔧 Spesifikasi Teknis

### Framework & Dependencies
- **Next.js 15** dengan App Router
- **React 19** untuk UI components
- **Tailwind CSS** untuk styling
- **FakeStore API** untuk data produk

### Teknik Rendering yang Diimplementasikan

#### 1️⃣ **SSG - Static Site Generation** (Homepage)
```
📌 Lokasi: /app/page.js
✓ Data di-fetch saat BUILD TIME
✓ HTML static di-cache
✓ ISR: Revalidate setiap 3600 detik (1 jam)
✓ Performa: ⚡⚡⚡ Super Cepat
✓ Use case: Data yang jarang berubah
```

#### 2️⃣ **SSR - Server-Side Rendering** (Product Detail)
```
📌 Lokasi: /app/products/[id]/page.js
✓ Data di-fetch PER REQUEST
✓ Rendering terjadi di server
✓ cache: 'no-store' - tidak di-cache
✓ Performa: ⚡⚡ Cepat
✓ Use case: Data dinamis real-time
```

#### 3️⃣ **CSR - Client-Side Rendering** (Search & Filter)
```
📌 Lokasi: /components/SearchBar.js
✓ Rendering terjadi di BROWSER
✓ useState untuk manage state
✓ useEffect untuk side effects
✓ Performa: ⚡ Normal tapi interaktif
✓ Use case: Fitur interaktif & real-time user input
```

### State Management

```javascript
// 1. Local State dengan useState
const [searchTerm, setSearchTerm] = useState('');
const [selectedCategory, setSelectedCategory] = useState('all');
const [loading, setIsLoading] = useState(false);

// 2. Global State dengan Context API
const { cart, addToCart, removeFromCart } = useCart();
```

---

## 📁 Struktur Folder

```
project-root/
├── app/
│   ├── layout.js              # Root layout (provider setup)
│   ├── page.js                # Homepage (SSG)
│   ├── globals.css            # Global styling
│   ├── not-found.js           # 404 page
│   └── products/
│       └── [id]/
│           └── page.js        # Product detail (SSR)
│
├── components/
│   ├── Navbar.js              # Navigation & cart
│   ├── ProductCard.js         # Product card component
│   └── SearchBar.js           # Search & filter (CSR)
│
├── context/
│   └── CartContext.js         # Cart context provider
│
├── lib/
│   └── api.js                 # API fetch utilities
│
├── public/                    # Static files (belum ada)
│
├── .env.local                 # Environment variables
├── .gitignore                 # Git ignore
├── package.json               # Dependencies
├── next.config.js             # Next.js config
├── tailwind.config.js         # Tailwind config
├── postcss.config.js          # PostCSS config
└── README.md                  # Documentation
```

---

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js 18+ dan npm/yarn installed
- Terminal/Command Prompt

### Step 1: Install Dependencies
```bash
npm install
# atau
yarn install
```

### Step 2: Run Development Server
```bash
npm run dev
# atau
yarn dev
```

### Step 3: Buka Browser
Buka browser dan akses: **http://localhost:3000**

---

## 📚 Penjelasan SSG, SSR, CSR

### SSG (Static Site Generation)

**Apa itu?**
- HTML direnderer **saat BUILD TIME**, bukan saat request
- File HTML sudah final dan tidak berubah

**Di Project Ini:**
```javascript
// app/page.js
export const revalidate = 3600; // ISR: revalidate setiap 1 jam

async function HomePage() {
  const products = await getAllProducts();
  // Data ini diambil saat build, bukan saat user membuka halaman
  return (...)
}
```

**Alur Kerja:**
```
1. npm run build → Fetch data dari API → Generate HTML statis
2. HTML file tersimpan di .next folder
3. User buka site → Server kirim file HTML yang sudah jadi
4. User dapat halaman SUPER CEPAT (dari cache)
5. Setelah 1 jam → ISR trigger regenerate halaman dengan data terbaru
```

**Keuntungan:**
- ⚡ Performa super cepat (instant)
- 💰 Hemat resource server
- 🔒 Cocok untuk SEO

**Kekurangan:**
- ❌ Data tidak real-time
- ❌ Perlu rebuild jika ingin update data

---

### SSR (Server-Side Rendering)

**Apa itu?**
- HTML direnderer **PER REQUEST** di server
- Setiap kali user akses halaman, server generate HTML baru

**Di Project Ini:**
```javascript
// app/products/[id]/page.js
// Tidak ada export revalidate atau ISR

async function ProductDetailPage({ params }) {
  // Data ini diambil SETIAP KALI user buka halaman ini
  const product = await getProductById(params.id);
  return (...)
}
```

**Alur Kerja:**
```
1. User buka /products/1
2. Server terima request
3. Server fetch data dari API → Generate HTML di-the-fly
4. Server kirim HTML yang sudah jadi ke user
5. User terima halaman (lebih lambat dari SSG karena harus fetch)
```

**Keuntungan:**
- ✅ Data selalu FRESH & real-time
- ✅ Cocok untuk data yang sering berubah
- ✅ Meta tags dinamis (SEO friendly)

**Kekurangan:**
- 🐌 Lebih lambat dari SSG (server harus fetch every request)
- 💰 Lebih banyak resource server

---

### CSR (Client-Side Rendering)

**Apa itu?**
- HTML direnderer **DI BROWSER** user
- Server hanya kirim JavaScript bundle
- Browser executeJavaScript untuk render halaman

**Di Project Ini:**
```javascript
// components/SearchBar.js
'use client';

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setFilteredProducts] = useState([]);

  useEffect(() => {
    // Fetch dan render terjadi di BROWSER, bukan server
    const applyFilters = async () => {
      const filtered = await searchProducts(searchTerm);
      setFilteredProducts(filtered);
    };
    applyFilters();
  }, [searchTerm]);

  return (...)
}
```

**Alur Kerja:**
```
1. User buka halaman
2. Server kirim HTML + JavaScript bundle
3. Browser load HTML (mungkin blank dulu)
4. JavaScript execute di browser
5. Browser fetch data dari API
6. Browser render UI berdasarkan data
7. User lihat halaman (agak lambat first load, tapi interaktif setelahnya)
```

**Keuntungan:**
- ✅ Interaktif dan real-time
- ✅ Server load ringan
- ✅ Update UI tanpa reload halaman

**Kekurangan:**
- 🐢 First load lebih lambat
- ❌ JavaScript harus di-download dan di-execute
- ❌ Less optimal untuk SEO

---

## 🏗️ Struktur Kode & Component

### CartContext (State Management)

```javascript
// context/CartContext.js
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  
  const addToCart = (product) => {
    // Logic untuk add to cart
  };
  
  return (
    <CartContext.Provider value={{ cart, addToCart, ... }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
```

**Cara Menggunakan:**
```javascript
// Di component manapun
import { useCart } from '@/context/CartContext';

export default function MyComponent() {
  const { cart, addToCart } = useCart();
  
  const handleAdd = () => {
    addToCart(product);
  };
  
  return (...)
}
```

---

### API Utilities

```javascript
// lib/api.js

// SSG - dengan revalidate (ISR)
export async function getAllProducts() {
  const res = await fetch(`${API_BASE_URL}/products`, {
    next: { revalidate: 3600 }, // ISR
  });
  return await res.json();
}

// SSR - dengan cache: 'no-store'
export async function getProductById(id) {
  const res = await fetch(`${API_BASE_URL}/products/${id}`, {
    cache: 'no-store', // Always fresh
  });
  return await res.json();
}
```

---

### ProductCard Component

Komponen reusable untuk menampilkan satu kartu produk:

```javascript
// components/ProductCard.js
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  return (
    <div className="bg-white rounded-lg shadow">
      <Image src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <span>${product.price}</span>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
```

---

## 📊 Perbandingan SSG vs SSR vs CSR

| Aspek | SSG | SSR | CSR |
|-------|-----|-----|-----|
| **Waktu Rendering** | Build time | Per request | Client side |
| **Kecepatan** | ⚡⚡⚡ | ⚡⚡ | ⚡ |
| **Data Fresh** | ❌ (setelah revalidate) | ✅ Always | ✅ Always |
| **SEO** | ✅ Excellent | ✅ Good | ⚠️ Perlu setup |
| **Use case** | Blog, docs, static | Dynamic data | Interactive features |
| **Di Project** | Homepage | Product detail | Search & filter |

---

## 🧪 Testing di Development

### Cek SSG - Homepage
1. Buka `http://localhost:3000`
2. Perhatikan loading time (sangat cepat)
3. Build production: `npm run build`
4. Cek file di `.next/server/app` - ada HTML statis!

### Cek SSR - Product Detail
1. Buka `http://localhost:3000/products/1`
2. Perhatikan server logs - ada fetch data dari API
3. Buka 2x halaman yang berbeda - data berbeda setiap kali

### Cek CSR - Search & Filter
1. Buka homepage
2. Type di search box - lihat filtering terjadi real-time
3. Buka DevTools (F12) → Network - lihat fetch API calls

---

## 🎓 Catatan untuk Dosen/Pembimbing

✅ **Requirement yang Dipenuhi:**

1. ✅ Framework Next.js dengan App Router
2. ✅ Folder structure modular dan rapi
3. ✅ SSG implementasi di homepage dengan ISR
4. ✅ SSR implementasi di product detail page
5. ✅ CSR implementasi di search & filter
6. ✅ Integrasi FakeStore API
7. ✅ State management dengan useState + Context API
8. ✅ Komponen modular (ProductCard, Navbar, SearchBar)
9. ✅ Loading indicator & error handling
10. ✅ Responsive design dengan Tailwind CSS
11. ✅ Image optimization dengan next/image
12. ✅ Clean code dengan komentar lengkap

---

## 📝 License

Educational Project - Tugas PABP

---

## 📧 Kontak

- **Student**: Subagas Herlambang
- **Class**: D
- **Subject**: PABP (Pengembangan Aplikasi Berbasis Platform)
- **Task**: Tugas 1

---

**Happy Coding! 🚀**
