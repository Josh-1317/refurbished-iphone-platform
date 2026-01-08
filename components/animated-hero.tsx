"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

export function AnimatedHero() {
  const [currentWord, setCurrentWord] = useState(0)
  const words = ["Premium", "Certified", "Affordable", "Trusted"]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-accent-emphasis to-secondary-emphasis py-20 md:py-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 size-72 rounded-full bg-white blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 size-96 rounded-full bg-white blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="mb-6 overflow-hidden">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 text-balance">
              <span className="inline-block animate-slide-in-from-top">{words[currentWord]}</span>
              <br />
              <span className="text-white/90">Refurbished iPhones</span>
            </h1>
          </div>

          <p className="text-lg md:text-xl text-white/90 mb-8 text-pretty leading-relaxed">
            Quality certified devices at honest prices. Every phone thoroughly tested with real-time availability. No
            games, no confusion.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-xl transition-all hover:scale-105"
              asChild
            >
              <a href="#catalog">Browse Catalog</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-primary transition-all hover:scale-105 bg-transparent"
              asChild
            >
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                Contact on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
