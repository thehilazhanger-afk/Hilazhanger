import { AnnouncementBar } from "@/components/announcement-bar"
import { Navbar } from "@/components/navbar"
import { HeroCarousel } from "@/components/hero-carousel"
import { HeroContent } from "@/components/hero-content"
import { FeaturedCategories } from "@/components/featured-categories"
import { BestSellers } from "@/components/best-sellers"
import { InstagramSection } from "@/components/instagram-section"
import { Footer } from "@/components/footer"
import { BottomNav } from "@/components/bottom-nav"

export default function Home() {
  return (
    <main className="min-h-screen pb-20 md:pb-0">
      <AnnouncementBar />
      <Navbar />
      <HeroCarousel />
      <HeroContent />
      <FeaturedCategories />
      <BestSellers />
      <InstagramSection />
      <Footer />
      <BottomNav />
    </main>
  )
}
