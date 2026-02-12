import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"

interface ArtistCardProps {
  name: string
  badge?: string
  images: string[]
  isOnline?: boolean
  singleImage?: boolean
  customCta?: string // Added customCta prop for custom button text
}

export function ArtistCard({ name, badge, images, isOnline, singleImage, customCta }: ArtistCardProps) {
  const profileImage = images[0] || "/placeholder.svg"
  const featureImages = images.slice(1, 4)

  return (
    <Card className="overflow-hidden bg-zinc-900 border-border p-0 relative">
      {singleImage ? (
        <div className="relative w-full h-[90px] overflow-hidden bg-secondary">
          <Image src={featureImages[0] || "/placeholder.svg"} alt="" fill className="object-cover" />
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-0 h-[90px]">
          {featureImages.map((image, i) => (
            <div key={i} className="relative w-full h-full overflow-hidden bg-secondary">
              <Image src={image || "/placeholder.svg"} alt="" fill className="object-cover" />
            </div>
          ))}
        </div>
      )}

      <div className="absolute top-[90px] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="h-16 w-16 rounded-sm bg-muted border-4 border-zinc-900 overflow-hidden">
          <Image
            src={profileImage || "/placeholder.svg"}
            alt={name}
            width={64}
            height={64}
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      {/* Bottom row: username, badge, and browse button */}
      <div className="bg-zinc-900 py-4 px-4 text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <span className="font-semibold text-sm">{name}</span>
          {badge && <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-600 text-white">{badge}</span>}
        </div>

        <Button variant="outline" size="sm" className="w-full bg-white text-black hover:bg-gray-100 font-bold text-xs">
          {customCta || "Browse Shop"}
        </Button>
      </div>
    </Card>
  )
}
