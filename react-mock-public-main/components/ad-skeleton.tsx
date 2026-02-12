"use client"

export function AdSkeleton() {
  return (
    <div className="rounded-lg overflow-hidden bg-card border border-gray-200 w-full">
      {/* Image skeleton */}
      <div className="h-64 bg-gray-100 animate-pulse" />
      {/* Content skeleton */}
      <div className="p-3 bg-white">
        <div className="h-4 bg-gray-100 rounded animate-pulse mb-2 w-3/4" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gray-100 animate-pulse" />
            <div className="h-3 bg-gray-100 rounded animate-pulse w-16" />
          </div>
          <div className="h-3 bg-gray-100 rounded animate-pulse w-8" />
        </div>
      </div>
    </div>
  )
}
