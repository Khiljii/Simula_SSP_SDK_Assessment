"use client"

import { Sidebar } from "@/components/sidebar"
import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useState } from "react"
import { ChevronRight } from "lucide-react"
import { ChessGame } from "@/components/chess-game"

export default function GamesPage() {
  const [showChessModal, setShowChessModal] = useState(false)
  const [showChessGame, setShowChessGame] = useState(false)

  const games = [
    {
      name: "Chess",
      description: "Classic strategy board game",
      image: "/games/chess.jpg",
    },
    {
      name: "Black Jack",
      description: "Beat the dealer to 21",
      image: "/games/blackjack.jpg",
    },
    {
      name: "Basketball",
      description: "Shoot hoops and score big",
      image: "/games/basketball.jpg",
    },
    {
      name: "Tetris",
      description: "Stack blocks and clear lines",
      image: "/games/tetris.jpg",
    },
  ]

  const chessStyles = [
    {
      name: "Classic",
      author: "Traditional Masters",
      image: "/games/chess-classic.jpg",
      profilePic: "/games/profiles/traditional-masters.jpg",
    },
    {
      name: "Cyberpunk",
      author: "Neon Knights",
      image: "/games/chess-cyberpunk.jpg",
      profilePic: "/games/profiles/neon-knights.jpg",
    },
    {
      name: "Neon Wizard",
      author: "Mystic Arts Studio",
      image: "/games/chess-neon-wizard.jpg",
      profilePic: "/games/profiles/mystic-arts.jpg",
    },
    {
      name: "Revolution",
      author: "Historical Games Co",
      image: "/games/chess-revolution.jpg",
      profilePic: "/games/profiles/historical-games.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <Sidebar />

      <main className="ml-20 pt-0">
        {/* Page Title Section */}
        <div className="bg-zinc-900 px-8 py-6 border-b border-zinc-800">
          <h1 className="text-3xl font-bold text-white">Games</h1>
        </div>

        {/* Games Grid */}
        <div className="p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Featured Games</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {games.map((game) => (
              <Card
                key={game.name}
                className="bg-zinc-900 border-zinc-800 overflow-hidden hover:border-primary transition-colors p-0"
              >
                <div className="relative h-64 w-full">
                  <Image src={game.image || "/placeholder.svg"} alt={game.name} fill className="object-cover" />
                </div>
                <div className="p-4 space-y-3">
                  <h3 className="text-xl font-bold text-white">{game.name}</h3>
                  <p className="text-sm text-gray-400">{game.description}</p>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90"
                    onClick={() => {
                      if (game.name === "Chess") {
                        setShowChessModal(true)
                      }
                    }}
                  >
                    Play Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Dialog open={showChessModal} onOpenChange={setShowChessModal}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-white max-w-[90vw] sm:max-w-[90vw] w-[90vw] max-h-[90vh] overflow-y-auto p-8">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold">Choose Your Chess Style</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-4 gap-8 mt-6">
            {chessStyles.map((style) => (
              <button
                key={style.name}
                onClick={() => {
                  if (style.name === "Classic") {
                    setShowChessModal(false)
                    setShowChessGame(true)
                  }
                }}
                className="group relative bg-zinc-800 rounded-md overflow-hidden hover:ring-2 hover:ring-primary transition-all flex flex-col h-full"
              >
                <div className="relative w-full aspect-square flex-shrink-0">
                  <Image src={style.image || "/placeholder.svg"} alt={style.name} fill className="object-cover" />
                </div>
                <div className="p-4 flex items-center justify-between flex-grow">
                  <div className="text-left flex items-center gap-3">
                    <Image
                      src={style.profilePic || "/placeholder.svg"}
                      alt={style.author}
                      width={32}
                      height={32}
                      className="rounded-sm object-cover"
                    />
                    <div>
                      <h3 className="font-bold text-lg">{style.name}</h3>
                      <p className="text-sm text-gray-400 flex items-center gap-1">
                        {style.author}
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-6">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg">View All Styles</Button>
          </div>
        </DialogContent>
      </Dialog>

      {showChessGame && <ChessGame onClose={() => setShowChessGame(false)} />}
    </div>
  )
}
