'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import toast from 'react-hot-toast';

export default function CheckoutForm() {
  const { cart, getTotalPrice, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '' });

  const total = getTotalPrice();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.address) {
      toast.error('Isi semua field pengiriman terlebih dahulu');
      return;
    }

    if (cart.length === 0) {
      toast.error('Keranjang kosong');
      return;
    }

    setLoading(true);

    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 1500));

    // Create order object with status tracking timeline
    const now = new Date();
    const order = {
      id: 'ORD-' + Date.now(),
      createdAt: now.toISOString(),
      customer: { ...form },
      items: cart,
      total: total,
      status: 'pending', // pending, shipped, delivered
      timeline: [
        {
          status: 'pending',
          label: 'Pesanan Dikonfirmasi',
          description: 'Pesanan Anda telah diterima dan sedang diproses.',
          timestamp: now.toISOString(),
          icon: '📋',
        },
        {
          status: 'shipped',
          label: 'Dalam Pengiriman',
          description: 'Pesanan Anda sedang dalam perjalanan ke alamat Anda.',
          timestamp: null,
          icon: '🚚',
        },
        {
          status: 'delivered',
          label: 'Terkirim',
          description: 'Pesanan Anda telah sampai. Terima kasih telah berbelanja!',
          timestamp: null,
          icon: '✅',
        },
      ],
      estimatedDelivery: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString(), // +3 hari
    };

    // Save to localStorage orders
    try {
      const raw = localStorage.getItem('orders');
      const orders = raw ? JSON.parse(raw) : [];
      orders.unshift(order);
      localStorage.setItem('orders', JSON.stringify(orders));
    } catch (err) {
      console.error('Error saving order', err);
    }

    clearCart();
    setLoading(false);
    toast.success('Pesanan berhasil! Nomor: ' + order.id);
    router.push('/orders');
  };

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">Checkout</h2>

      <form onSubmit={handlePlaceOrder} className="space-y-4">
        <div className="grid grid-cols-1 gap-3">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Nama lengkap" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100" />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100" />
          <textarea name="address" value={form.address} onChange={handleChange} placeholder="Alamat pengiriman" rows="3" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100" />
        </div>

        <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300 mb-2">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm font-semibold text-gray-800 dark:text-white">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={loading} className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-xl font-semibold hover:opacity-95">
            {loading ? 'Memproses...' : 'Bayar & Pesan Sekarang'}
          </button>
        </div>
      </form>
    </div>
  );
}
