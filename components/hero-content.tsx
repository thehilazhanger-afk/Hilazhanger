import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroContent() {
  return (
    <section className="bg-background px-4 py-8 text-center">
      {/* Premium badge */}
      <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 mb-6 shadow-sm">
        <Sparkles className="w-4 h-4 text-[#C9A050]" />
        <span className="text-sm font-medium tracking-wider text-primary uppercase">
          Premium Fashion Collection
        </span>
      </div>

      {/* Main headline */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-foreground mb-2 leading-tight">
        Elevate Your
      </h2>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium mb-4 leading-tight">
        <span className="text-foreground">Style </span>
        <span className="text-[#C9A050] relative">
          Journey
          <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#C9A050]" />
        </span>
      </h2>

      {/* Tagline */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="w-6 h-px bg-primary" />
        <p className="text-lg font-serif italic text-primary">Where fantasy Unfolds</p>
        <span className="w-6 h-px bg-primary" />
      </div>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed max-w-md mx-auto mb-6 font-sans">
        Curated collections blending timeless elegance with contemporary fashion for the modern woman.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button 
          size="lg" 
          className="rounded-full px-8 py-6 text-sm tracking-wider uppercase bg-primary hover:bg-primary/90 text-white font-medium"
        >
          Shop Collection
        </Button>
        <Button 
          variant="outline" 
          size="lg"
          className="rounded-full px-8 py-6 text-sm tracking-wider uppercase border-[#C9A050] text-[#C9A050] hover:bg-[#C9A050] hover:text-white font-medium"
        >
          View Lookbook
        </Button>
      </div>
    </section>
  )
}
