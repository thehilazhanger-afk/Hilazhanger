"use client"

import { useState, useEffect } from "react"
import { X, Gift } from "lucide-react"

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="gradient-burgundy text-white py-2 px-4 relative overflow-hidden">
      <div className="flex items-center justify-center">
        <div className="overflow-hidden whitespace-nowrap flex-1">
          <div className="animate-scroll inline-flex gap-16">
            {/* Duplicate content for seamless loop */}
            {[1, 2].map((_, idx) => (
              <div key={idx} className="inline-flex items-center gap-16">
                <span className="text-sm font-medium tracking-wider">HILAZ HANGER</span>
                <span className="text-xs opacity-70">*</span>
                <span className="flex items-center gap-2 text-sm">
                  <Gift className="w-4 h-4" />
                  <span className="font-medium">Buy 3 or More</span>
                  <span className="bg-[#C9A050] text-white px-2 py-0.5 rounded text-xs font-bold">10% OFF</span>
                </span>
                <span className="text-xs opacity-70">*</span>
                <span className="text-sm font-medium tracking-wider">HILAZ HANGER</span>
                <span className="text-xs opacity-70">*</span>
                <span className="flex items-center gap-2 text-sm">
                  <Gift className="w-4 h-4" />
                  <span className="font-medium">Buy 3 or More</span>
                  <span className="bg-[#C9A050] text-white px-2 py-0.5 rounded text-xs font-bold">10% OFF</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
        aria-label="Close announcement"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  )
}
