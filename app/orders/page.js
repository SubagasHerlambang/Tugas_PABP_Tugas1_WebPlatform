"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Status color mapping
const statusColors = {
  pending: { bg: 'bg-yellow-50 dark:bg-yellow-900/20', text: 'text-yellow-700 dark:text-yellow-300', badge: '⏳' },
  shipped: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-300', badge: '🚚' },
  delivered: { bg: 'bg-green-50 dark:bg-green-900/20', text: 'text-green-700 dark:text-green-300', badge: '✅' },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('orders');
      const allOrders = raw ? JSON.parse(raw) : [];
      setOrders(allOrders);
    } catch (err) {
      console.error(err);
    }
  }, []);

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Riwayat Pesanan</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Kelola dan lacak pesanan Anda</p>

        {orders.length === 0 ? (
          <div className="p-12 bg-white dark:bg-gray-800 rounded-xl text-center shadow-sm border border-gray-100 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-lg">Belum ada pesanan.</p>
            <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg transition-colors">
              Mulai Belanja Sekarang
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {orders.map((order) => {
              const statusInfo = statusColors[order.status] || statusColors.pending;
              return (
                <div key={order.id} className={`p-6 rounded-xl shadow-sm border transition-all hover:shadow-md ${statusInfo.bg}`}>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    {/* Left: Order Info */}
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{statusInfo.badge}</span>
                        <div>
                          <div className={`font-bold text-lg ${statusInfo.text}`}>
                            {order.id}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {new Date(order.createdAt).toLocaleDateString('id-ID', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                        <p><strong>Penerima:</strong> {order.customer.name}</p>
                        <p><strong>Alamat:</strong> {order.customer.address}</p>
                        <p><strong>Items:</strong> {order.items.length} produk</p>
                      </div>
                    </div>

                    {/* Right: Price & Buttons */}
                    <div className="flex flex-col items-end gap-3">
                      <div className="text-right">
                        <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          ${order.total.toFixed(2)}
                        </div>
                      </div>
                      
                      <Link
                        href={`/orders/${order.id}`}
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-all text-sm font-medium"
                      >
                        Lihat Detail & Tracking
                      </Link>
                    </div>
                  </div>

                  {/* Status bar */}
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      {order.status === 'pending' && '⏳ Order sedang diproses'}
                      {order.status === 'shipped' && '🚚 Dalam perjalanan ke alamat Anda'}
                      {order.status === 'delivered' && '✅ Pesanan telah terkirim'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
