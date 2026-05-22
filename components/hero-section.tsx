import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center floral-bg">
      {/* Decorative floral overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 via-transparent to-primary/10" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <p className="text-sm tracking-[0.3em] uppercase text-accent font-medium mb-4">
              New Collection 2026
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight mb-6 text-balance text-foreground">
              Where <span className="text-primary italic">Fantasy</span> Unfolds
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Discover our enchanting collection of romantic silhouettes and dreamy fabrics, 
              crafted for the woman who embraces elegance and grace.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="rounded-full px-8 py-6 text-sm tracking-widest uppercase bg-primary hover:bg-primary/90"
              >
                Shop Collection
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="rounded-full px-8 py-6 text-sm tracking-widest uppercase border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              >
                View Lookbook
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Decorative circle */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl" />
              <div className="relative aspect-[3/4] w-72 sm:w-80 lg:w-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-card">
                <Image
                  src="/images/hero-model.jpg"
                  alt="Elegant fashion model"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-card px-6 py-3 rounded-2xl shadow-lg border border-border">
                <p className="text-xs tracking-widest uppercase text-muted-foreground">Starting from</p>
                <p className="text-2xl font-semibold text-accent">Rs.999</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs tracking-widest uppercase">Explore</span>
        <div className="w-px h-10 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  )
}
