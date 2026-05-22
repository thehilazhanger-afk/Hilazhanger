"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const banners = [
  {
    id: 1,
    image: "/images/promo-banner-1.jpg",
    title: "Special Offer",
    subtitle: "Buy 3 or More Items",
    highlight: "10% OFF",
    tagline: "Where fantasy unfolds",
    cta: "Shop Now"
  },
  {
    id: 2,
    image: "/images/promo-banner-2.jpg",
    title: "New Collection",
    subtitle: "Summer Elegance",
    highlight: "2026",
    tagline: "Where fantasy unfolds",
    cta: "Explore"
  },
  {
    id: 3,
    image: "/images/promo-banner-3.jpg",
    title: "Premium Dresses",
    subtitle: "Handpicked Selection",
    highlight: "New",
    tagline: "Where fantasy unfolds",
    cta: "View All"
  }
]

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => setCurrentSlide(index)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % banners.length)

  return (
    <section className="relative bg-background px-4 py-6">
      {/* Carousel Container */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg">
        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1]">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              {/* Overlay with content */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6">
                <p className="text-sm sm:text-base font-serif italic mb-2 text-white/90">{banner.title}</p>
                <h2 className="text-lg sm:text-xl font-serif font-medium mb-1 tracking-wide uppercase">
                  {banner.subtitle}
                </h2>
                <p className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#C9A050] mb-2">
                  {banner.highlight}
                </p>
                <p className="text-sm sm:text-base font-serif italic text-white/80 mb-4">{banner.tagline}</p>
                <Button 
                  className="bg-white/20 hover:bg-white/30 text-white border border-white/50 rounded-full px-6 py-2 text-sm font-serif italic backdrop-blur-sm"
                >
                  {banner.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/30 hover:bg-white/50 flex items-center justify-center backdrop-blur-sm transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/30 hover:bg-white/50 flex items-center justify-center backdrop-blur-sm transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>

        {/* Slide indicator */}
        <div className="absolute top-4 right-4 bg-[#8B6060]/80 text-white text-sm px-3 py-1 rounded-full backdrop-blur-sm">
          {String(currentSlide + 1).padStart(2, "0")} / {String(banners.length).padStart(2, "0")}
        </div>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-8 h-2 rounded-full transition-all ${
                index === currentSlide ? "bg-white" : "bg-white/40"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
