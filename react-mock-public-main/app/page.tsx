"use client"

import { Navigation } from "@/components/navigation"
import { Sidebar } from "@/components/sidebar"
import { CategoryFilter } from "@/components/category-filter"
import { ContentCard, ContentCardProps } from "@/components/content-card"
import { NativeBanner } from "@simula/react-sdk"
import cardsData from "@/data/cards.json"
import { useState, useEffect, useMemo } from "react"

const categories = [
  "All",
  "Sanctuary",
  "Fantasy",
  "Architecture Photography",
  "AI Art",
  "Superheroes",
  "My Little Pony",
  "Adoptables",
  "Anime and Manga",
  "Traditional Art",
  "Weapon Design",
]

const AD_INTERVAL = 2

function getColumnCount(width: number): number {
  if (width < 640) return 2
  if (width < 1024) return 3
  return 4
}

export default function Page() {
  const cards = cardsData.cards as ContentCardProps[]
  
  // Use lazy initial state to get correct column count on first render
  const [numColumns, setNumColumns] = useState(() => {
    if (typeof window !== 'undefined') {
      return getColumnCount(window.innerWidth)
    }
    return 2 // SSR fallback - start with mobile to prevent flash
  })
  
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleResize = () => {
      setNumColumns(getColumnCount(window.innerWidth))
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Create items array with cards and ad placeholders based on aggregate index
  type ColumnItem = { type: 'card'; card: ContentCardProps } | { type: 'ad'; position: number }
  
  const columns = useMemo(() => {
    // First create a flat list with ads inserted at regular aggregate intervals
    const flatItems: ColumnItem[] = []
    let adPosition = 0
    
    cards.forEach((card, index) => {
      flatItems.push({ type: 'card', card })
      // Insert ad after every AD_INTERVAL cards (aggregate, not per-column)
      if ((index + 1) % AD_INTERVAL === 0) {
        flatItems.push({ type: 'ad', position: adPosition++ })
      }
    })
    
    // Distribute items to columns round-robin
    const cols: ColumnItem[][] = Array.from({ length: numColumns }, () => [])
    flatItems.forEach((item, index) => {
      cols[index % numColumns].push(item)
    })
    
    return cols
  }, [cards, numColumns])

  return (
      <div className="min-h-screen flex-1 overflow-auto bg-white">
        <Navigation />
        <Sidebar />

        <div className="container mx-auto px-4 py-6 lg:pr-0 lg:pl-0 lg:ml-32">
          <main className="bg-white lg:px-0 lg:py-0 lg:ml-28">
            {/* Mini Games Row */}
            <div className="mb-8"></div>

            {/* Category Filter */}
            <div className="mb-6">
              <CategoryFilter categories={categories} activeCategory="All Posts" />
            </div>

            {/* Main Content - Masonry Layout with JS-controlled column widths */}
            {!mounted ? (
              <div className="flex items-center justify-center py-20">
                <div className="flex flex-col items-center gap-3">
                  <div 
                    className="w-8 h-8 border-3 border-gray-200 border-t-emerald-500 rounded-full animate-spin"
                    style={{ borderWidth: '3px' }}
                  />
                  <span className="text-sm text-gray-500">Loading feed...</span>
                </div>
              </div>
            ) : null}
            
            {/* Feed renders immediately - ads load in place with skeletons */}
            <div 
              className="flex" 
              style={{ 
                margin: '0 -6px',
                visibility: mounted ? 'visible' : 'hidden',
                position: mounted ? 'relative' : 'absolute',
                opacity: mounted ? 1 : 0,
              }}
            >
              {columns.map((column, colIndex) => (
                <div 
                  key={colIndex}
                  className="my-masonry-grid_column flex flex-col"
                  style={{ 
                    width: `${100 / numColumns}%`,
                    paddingLeft: '6px',
                    paddingRight: '6px',
                    boxSizing: 'border-box'
                  }}
                >
                  {column.map((item) => (
                    item.type === 'card' ? (
                      <div 
                        key={item.card.id}
                        style={{ marginBottom: '12px' }}
                      >
                        <ContentCard {...item.card} />
                      </div>
                    ) : (
                      <div
                        key={`ad-${item.position}`}
                        style={{ marginBottom: '12px' }}
                      >
                        <NativeBanner
                          slot="explore"
                          position={item.position}
                          width="100%"
                          onError={(error) => console.error('Ad error:', error)}
                          onImpression={() => console.log('Ad impression tracked!', item.position)}
                        />
                      </div>
                    )
                  ))}
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
  )
}
