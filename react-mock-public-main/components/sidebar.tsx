"use client"

import Link from "next/link"
import { Home, FileText, Plus, Wand2, User, Palette, ImageIcon, Sparkles, Bot, Video } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Sidebar() {
  return (
    <aside className="hidden lg:flex fixed left-0 top-[57px] h-[calc(100vh-57px)] w-56 border-border flex-col py-4 bg-white border-r-0 pt-8">
      <nav className="flex flex-col gap-1 px-3">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg bg-purple-50 text-purple-700"
        >
          <Home className="h-5 w-5" />
          Home
        </Link>

        <Link
          href="#"
          className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-100"
        >
          <FileText className="h-5 w-5" />
          Templates
        </Link>

        <Link
          href="#"
          className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-100"
        >
          <Plus className="h-5 w-5" />
          Post
        </Link>

        <Link
          href="#"
          className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-100"
        >
          <Wand2 className="h-5 w-5" />
          AI Apps
        </Link>

        <Link
          href="#"
          className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-100"
        >
          <User className="h-5 w-5" />
          Profile
        </Link>
      </nav>

      <div className="mt-6 px-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-2 px-3">
          <span>Tools</span>
          <div className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center text-gray-400">
            ?
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          <Link
            href="#"
            className="flex items-center gap-3 px-3 py-2 text-sm rounded-lg text-gray-700 hover:bg-gray-100"
          >
            <Palette className="h-5 w-5" />
            OC Maker
          </Link>

          <Link
            href="#"
            className="flex items-center gap-3 px-3 py-2 text-sm rounded-lg text-gray-700 hover:bg-gray-100"
          >
            <ImageIcon className="h-5 w-5" />
            AI Art Generator
          </Link>

          <Link
            href="#"
            className="flex items-center gap-3 px-3 py-2 text-sm rounded-lg text-gray-700 hover:bg-gray-100"
          >
            <Sparkles className="h-5 w-5" />
            Image Playground
          </Link>

          <Link
            href="#"
            className="flex items-center gap-3 px-3 py-2 text-sm rounded-lg text-gray-700 hover:bg-gray-100"
          >
            <Bot className="h-5 w-5" />
            Line Art Colorization
          </Link>

          <Link
            href="#"
            className="flex items-center gap-3 px-3 py-2 text-sm rounded-lg text-gray-700 hover:bg-gray-100"
          >
            <Wand2 className="h-5 w-5" />
            Sketch Simplification
          </Link>

          
        </nav>
      </div>

      <div className="mt-auto px-3">
        <div className="bg-white p-3 border border-border mb-3 border-l-0 border-r-0 border-b-0 rounded-none">
          <div className="text-xs text-gray-600 mb-1 text-center">sparkly marshmallow </div>
          <div className="text-sm font-semibold mb-2 text-center">580 Zaps</div>
        </div>
        <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-full">
          <Sparkles className="h-4 w-4 mr-2" />
          Upgrade now
        </Button>
      </div>
    </aside>
  )
}
