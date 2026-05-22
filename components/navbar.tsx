"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"

const navLinks = [
  { name: "New Arrivals", href: "#" },
  { name: "Collections", href: "#" },
  { name: "Dresses", href: "#" },
  { name: "Accessories", href: "#" },
  { name: "Sale", href: "#" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <header className="sticky top-0 z-50 gradient-navbar">
      <div className="px-4 py-3">
        {/* Top row - Menu, Logo, Brand */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                aria-label="Open menu" 
                className="bg-[#4A2028] hover:bg-[#5A2A30] text-white rounded-lg w-10 h-10"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bg-background">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between pb-6 border-b border-border">
                  <span className="text-xl font-serif font-medium tracking-wide text-primary">Menu</span>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon">
                      <X className="w-5 h-5" />
                    </Button>
                  </SheetClose>
                </div>
                <nav className="flex flex-col gap-1 py-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="py-3 text-lg font-serif tracking-wide hover:text-primary transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo and Brand */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30 bg-white">
              <Image
                src="/images/logo.jpg"
                alt="Hilaz Hanger Logo"
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-xl font-serif font-semibold tracking-wide text-white">
              Hilaz Hanger
            </h1>
          </Link>
        </div>

        {/* Search bar */}
        <div className="mt-3 relative">
          <Input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-4 pr-12 rounded-full bg-white border-0 text-foreground placeholder:text-muted-foreground font-sans"
          />
          <Button
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#C9A050] hover:bg-[#B8903F] text-white"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
