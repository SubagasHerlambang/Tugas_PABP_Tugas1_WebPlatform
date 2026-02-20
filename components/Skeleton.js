'use client';

/**
 * Komponen Skeleton Loading
 * Menampilkan placeholder saat data sedang di-load
 */
export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full animate-pulse">
      {/* Image placeholder */}
      <div className="w-full h-48 bg-gray-200" />

      {/* Content placeholder */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Category badge */}
        <div className="h-6 bg-gray-200 rounded-full w-24 mb-2" />

        {/* Title */}
        <div className="space-y-2 mb-2">
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
        </div>

        {/* Description */}
        <div className="space-y-2 mb-3">
          <div className="h-3 bg-gray-200 rounded w-full" />
          <div className="h-3 bg-gray-200 rounded w-full" />
          <div className="h-3 bg-gray-200 rounded w-4/5" />
        </div>

        {/* Rating */}
        <div className="mb-3 h-4 bg-gray-200 rounded w-40" />

        {/* Price & buttons */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t">
          <div className="h-6 bg-gray-200 rounded w-20" />
          <div className="flex gap-2">
            <div className="h-8 bg-gray-200 rounded w-16" />
            <div className="h-8 bg-gray-200 rounded w-16" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Grid skeleton untuk load state
 */
export function ProductGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
