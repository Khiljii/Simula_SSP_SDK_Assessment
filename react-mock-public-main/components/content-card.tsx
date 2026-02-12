"use client"

import Image from "next/image"
import { Heart } from "lucide-react"

export interface ContentCardProps {
  id: number
  title: string
  image: string
  artist: string
  artistInitials: string
  artistGradient: string
  likes: number
  height: number
  featured: boolean
  featuredGradient?: string
}

export function ContentCard({
  title,
  image,
  artist,
  artistInitials,
  artistGradient,
  likes,
  height,
  featured,
  featuredGradient,
}: ContentCardProps) {
  const cardContent = (
    <div className="rounded-lg overflow-hidden bg-card w-full">
      <div 
        className="relative bg-secondary group cursor-pointer w-full overflow-hidden"
        style={{ height: `${height}px` }}
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:opacity-90 transition-opacity"
        />
      </div>
      <div className="p-3 bg-white">
        <h3 className="font-bold text-gray-900 text-sm mb-2">{title}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${artistGradient} flex items-center justify-center text-white text-[10px] font-bold`}>
              {artistInitials}
            </div>
            <span className="text-xs text-gray-600">{artist}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Heart className="w-3.5 h-3.5" />
            <span className="text-xs">{likes}</span>
          </div>
        </div>
      </div>
    </div>
  )

  if (featured && featuredGradient) {
    return (
      <div className={`rounded-lg p-0.5 bg-gradient-to-r ${featuredGradient} w-full overflow-hidden`}>
        {cardContent}
      </div>
    )
  }

  return (
    <div className="rounded-lg overflow-hidden bg-card border border-gray-200 w-full">
      <div 
        className="relative bg-secondary group cursor-pointer w-full overflow-hidden"
        style={{ height: `${height}px` }}
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:opacity-90 transition-opacity"
        />
      </div>
      <div className="p-3 bg-white">
        <h3 className="font-bold text-gray-900 text-sm mb-2">{title}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${artistGradient} flex items-center justify-center text-white text-[10px] font-bold`}>
              {artistInitials}
            </div>
            <span className="text-xs text-gray-600">{artist}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Heart className="w-3.5 h-3.5" />
            <span className="text-xs">{likes}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
