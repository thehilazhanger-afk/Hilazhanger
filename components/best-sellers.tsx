"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Blush Silk Blouse",
    price: 1299,
    originalPrice: null,
    image: "/images/product-1.jpg",
    category: "Tops",
    isNew: true,
    href: "#",
  },
  {
    id: 2,
    name: "Rose Midi Skirt",
    price: 1599,
    originalPrice: 2199,
    image: "/images/product-2.jpg",
    category: "Skirts",
    isNew: false,
    href: "#",
  },
  {
    id: 3,
    name: "Ivory Knit Sweater",
    price: 1899,
    originalPrice: null,
    image: "/images/product-3.jpg",
    category: "Knitwear",
    isNew: true,
    href: "#",
  },
  {
    id: 4,
    name: "Gold Satin Dress",
    price: 2499,
    originalPrice: null,
    image: "/images/product-4.jpg",
    category: "Dresses",
    isNew: false,
    href: "#",
  },
]

function ProductCard({ product }: { product: typeof products[0] }) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <div className="group">
      <Link href={product.href} className="block">
        <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-secondary/50 mb-4 shadow-md">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isNew && (
              <span className="px-3 py-1.5 bg-primary text-primary-foreground text-xs tracking-widest uppercase rounded-full">
                New
              </span>
            )}
            {product.originalPrice && (
              <span className="px-3 py-1.5 bg-accent text-accent-foreground text-xs tracking-widest uppercase rounded-full">
                Sale
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            <Button
              size="icon"
              variant="secondary"
              className="w-10 h-10 rounded-full shadow-lg bg-card/90 backdrop-blur-sm"
              onClick={(e) => {
                e.preventDefault()
                setIsWishlisted(!isWishlisted)
              }}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? "fill-primary text-primary" : "text-foreground"}`} />
            </Button>
          </div>

          {/* Quick Add */}
          <div className="absolute inset-x-4 bottom-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <Button 
              className="w-full rounded-full shadow-lg bg-primary hover:bg-primary/90"
              onClick={(e) => {
                e.preventDefault()
              }}
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Add to Bag
            </Button>
          </div>
        </div>
      </Link>

      {/* Product Info */}
      <div className="px-1 text-center">
        <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">
          {product.category}
        </p>
        <Link href={product.href}>
          <h3 className="text-lg font-medium hover:text-primary transition-colors mb-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-center gap-2">
          <span className="text-lg font-semibold text-accent">Rs.{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              Rs.{product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export function BestSellers() {
  return (
    <section className="py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-[#C9A050] font-medium mb-3">
              Most Loved
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-foreground">
              Best Sellers
            </h2>
          </div>
          <Link 
            href="#" 
            className="text-sm tracking-widest uppercase text-primary hover:text-accent transition-colors flex items-center gap-2 group"
          >
            View All Products
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
