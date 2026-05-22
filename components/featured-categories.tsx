import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    name: "Dresses",
    description: "Romantic silhouettes for every occasion",
    image: "/images/category-dresses.jpg",
    count: "48 pieces",
    href: "#",
  },
  {
    name: "Outerwear",
    description: "Elegant jackets and cozy wraps",
    image: "/images/category-outerwear.jpg",
    count: "32 pieces",
    href: "#",
  },
  {
    name: "Accessories",
    description: "Delicate finishing touches",
    image: "/images/category-accessories.jpg",
    count: "64 pieces",
    href: "#",
  },
]

export function FeaturedCategories() {
  return (
    <section className="py-12 lg:py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <p className="text-sm tracking-[0.3em] uppercase text-[#C9A050] font-medium mb-3">
            Curated For You
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-foreground">
            Shop by Category
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
              
              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8 text-primary-foreground">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs tracking-widest uppercase opacity-80 mb-2">
                      {category.count}
                    </p>
                    <h3 className="text-2xl lg:text-3xl font-medium mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm opacity-80 max-w-[200px]">
                      {category.description}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
