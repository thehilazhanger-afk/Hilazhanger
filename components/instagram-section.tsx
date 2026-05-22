import Image from "next/image"
import Link from "next/link"
import { Instagram } from "lucide-react"

const instagramPosts = [
  { id: 1, image: "/images/instagram-1.jpg", likes: "2.4k" },
  { id: 2, image: "/images/instagram-2.jpg", likes: "1.8k" },
  { id: 3, image: "/images/instagram-3.jpg", likes: "3.2k" },
  { id: 4, image: "/images/instagram-4.jpg", likes: "2.1k" },
  { id: 5, image: "/images/instagram-5.jpg", likes: "1.5k" },
  { id: 6, image: "/images/instagram-6.jpg", likes: "2.8k" },
]

export function InstagramSection() {
  return (
    <section className="py-12 lg:py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-5 h-5 text-primary" />
            <p className="text-sm tracking-[0.3em] uppercase text-primary font-medium">
              @hilazhanger
            </p>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium mb-4 text-foreground">
            Follow Our Journey
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Join our community of fashion dreamers and discover daily style inspiration
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
          {instagramPosts.map((post) => (
            <Link
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-md"
            >
              <Image
                src={post.image}
                alt="Instagram post"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-primary-foreground text-center">
                  <Instagram className="w-6 h-6 mx-auto mb-1" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-primary hover:text-accent transition-colors group"
          >
            Follow Us on Instagram
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
