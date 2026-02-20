'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const statusBadges = {
  pending: { icon: '⏳', color: 'yellow', label: 'Tertunda' },
  shipped: { icon: '🚚', color: 'blue', label: 'Dalam Pengiriman' },
  delivered: { icon: '✅', color: 'green', label: 'Terkirim' },
};

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params.orderId;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Find order in localStorage
    try {
      const raw = localStorage.getItem('orders');
      const orders = raw ? JSON.parse(raw) : [];
      const found = orders.find(o => o.id === orderId);
      setOrder(found || null);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }, [orderId]);

  if (loading) {
    return (
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="animate-pulse space-y-4">
            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!order) {
    return (
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="p-12 bg-white dark:bg-gray-800 rounded-xl text-center shadow-sm">
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-lg">Pesanan tidak ditemukan</p>
            <Link href="/orders" className="inline-block bg-blue-600 text-white py-2 px-6 rounded-lg">
              Kembali ke Riwayat Pesanan
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const statusInfo = statusBadges[order.status] || statusBadges.pending;
  const completedSteps = order.timeline.filter(t => t.timestamp).length;

  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <Link href="/orders" className="text-blue-600 dark:text-blue-400 hover:underline mb-6 inline-block">
          ← Kembali ke Riwayat Pesanan
        </Link>

        {/* Order Header */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl shadow-sm mb-6 border border-blue-100 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Order ID</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{order.id}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                {new Date(order.createdAt).toLocaleDateString('id-ID', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl mb-2">{statusInfo.icon}</div>
              <div className={`text-sm font-semibold px-3 py-1 rounded-full bg-${statusInfo.color}-100 dark:bg-${statusInfo.color}-900/30 text-${statusInfo.color}-700 dark:text-${statusInfo.color}-300`}>
                {statusInfo.label}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Timeline */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm mb-6 border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">📍 Status Pengiriman</h2>
          
          <div className="space-y-6">
            {order.timeline.map((step, idx) => {
              const isCompleted = step.timestamp;
              const isActive = order.status === step.status;
              
              return (
                <div key={step.status} className="flex gap-6">
                  {/* Timeline dot & line */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg border-2 ${
                        isCompleted || isActive
                          ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-600 dark:text-green-400'
                          : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-500'
                      }`}
                    >
                      {step.icon}
                    </div>
                    {idx < order.timeline.length - 1 && (
                      <div
                        className={`w-1 h-16 mt-2 ${
                          isCompleted
                            ? 'bg-green-500'
                            : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pt-2 pb-4">
                    <h3 className={`font-semibold text-lg ${
                      isCompleted || isActive
                        ? 'text-gray-900 dark:text-white'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {step.label}
                    </h3>
                    <p className={`text-sm mt-1 ${
                      isCompleted || isActive
                        ? 'text-gray-600 dark:text-gray-300'
                        : 'text-gray-400 dark:text-gray-500'
                    }`}>
                      {step.description}
                    </p>
                    {step.timestamp && (
                      <div className="text-xs text-green-600 dark:text-green-400 font-medium mt-2">
                        ✓ {new Date(step.timestamp).toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    )}
                    {isActive && !step.timestamp && (
                      <div className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-2 animate-pulse">
                        ⏳ Status saat ini
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Estimated Delivery */}
        {order.estimatedDelivery && order.status !== 'delivered' && (
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-6 border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-900 dark:text-blue-100">
              📦 <strong>Perkiraan Tiba:</strong> {new Date(order.estimatedDelivery).toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>
        )}

        {/* Order Items */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm mb-6 border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">📦 Produk yang Dipesan</h2>
          
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center gap-4 flex-grow">
                  {item.image && (
                    <img src={item.image} alt={item.title} className="w-16 h-16 object-contain rounded" />
                  )}
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{item.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      ${item.price?.toFixed(2)} × {item.quantity}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 space-y-2">
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Subtotal</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Biaya Pengiriman</span>
              <span>Gratis 🎉</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white pt-2 border-t border-gray-200 dark:border-gray-700">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Customer Info */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">👤 Informasi Penerima</h2>
          
          <div className="space-y-3 text-gray-700 dark:text-gray-300">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Nama</p>
              <p className="font-medium">{order.customer.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
              <p className="font-medium">{order.customer.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Alamat Pengiriman</p>
              <p className="font-medium">{order.customer.address}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
