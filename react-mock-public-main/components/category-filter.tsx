"use client"

import { Button } from "@/components/ui/button"
import { TrendingUp, Star, Grid3x3, Palette, Trophy } from "lucide-react"
import { ChevronDown } from "lucide-react"

interface CategoryFilterProps {
  categories: string[]
  activeCategory?: string
}

export function CategoryFilter({ categories, activeCategory = "All Posts" }: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center gap-1 border-0"
      >
        <TrendingUp className="h-3.5 w-3.5" />
        Trending
        <ChevronDown className="h-3.5 w-3.5" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-900 hover:bg-gray-200 font-medium border-0"
      >
        All Posts
      </Button>

      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center gap-1 border-0"
      >
        <Star className="h-3.5 w-3.5" />
        Featured
      </Button>

      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center gap-1 border-0"
      >
        <Grid3x3 className="h-3.5 w-3.5" />
        Templates
      </Button>

      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center gap-1 border-0"
      >
        <Palette className="h-3.5 w-3.5" />
        Animation
      </Button>

      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center gap-1 border-0"
      >
        <Trophy className="h-3.5 w-3.5" />
        Leaderboard
      </Button>

      <div className="h-6 w-px bg-gray-300 mx-1" />

      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 font-normal border-0"
      >
        #OC
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 font-normal border-0"
      >
        #Kawaii
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 font-normal border-0"
      >
        #Furry
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 font-normal border-0"
      >
        #Ship
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 font-normal border-0"
      >
        #Waifu
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 font-normal border-0"
      >
        #Husbando
      </Button>
    </div>
  )
}
