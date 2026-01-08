"use client"

import { useState, useEffect } from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import CurvedLoop from "@/components/curved-loop"
import TextCursor from "@/components/text-cursor"
import Ballpit from "@/components/ballpit"
import { PhoneCard } from "@/components/phone-card"
import { Sparkles, Zap, Shield, ArrowRight, CheckCircle2, TrendingUp, Award } from "lucide-react"
import type { Phone } from "@/types"


export default function LandingPage() {
  const [featuredPhones, setFeaturedPhones] = useState<Phone[]>([])
  const [settings, setSettings] = useState<{ whatsapp: string; phone: string }>({ whatsapp: "", phone: "" })

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch("/api/settings")
        const data = await res.json()
        setSettings(data)
      } catch (error) {
        console.error("Failed to fetch settings", error)
      }
    }
    fetchSettings()
  }, [])

  useEffect(() => {
    async function fetchPhones() {
      try {
        const res = await fetch("/api/phones")
        const data: Phone[] = await res.json()
        setFeaturedPhones(data.filter(p => p.status === 'available').slice(0, 3))
      } catch (error) {
        console.error("Failed to fetch phones", error)
      }
    }
    fetchPhones()
  }, [])

  return (
    <>
      <TextCursor text="📱" spacing={80} maxPoints={8} />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        <section className="relative overflow-hidden min-h-screen flex items-center">
          <div className="absolute inset-0">
            <Ballpit
              followCursor={true}
              count={100}
              colors={[0xbae6fd, 0xddd6fe, 0x99f6e4, 0xbfdbfe, 0xfde68a]}
              minSize={0.4}
              maxSize={1.5}
              gravity={0.008}
              friction={0.998}
              wallBounce={0.96}
            />
          </div>

          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl animate-pulse" />
            <div
              className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-500/20 blur-3xl animate-pulse"
              style={{ animationDelay: "1s" }}
            />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-3xl animate-pulse"
              style={{ animationDelay: "2s" }}
            />
          </div>

          <div className="container mx-auto px-4 relative z-10 py-32">
            <div className="max-w-5xl mx-auto">
              <div className="inline-flex items-center gap-3 bg-white/30 backdrop-blur-xl px-8 py-4 rounded-full mb-8 border border-white/50 shadow-2xl animate-slide-in-from-top">
                <Award className="size-6 text-blue-600" />
                <span className="text-foreground font-bold text-lg">Salem's Exclusive Pre-Owned iPhone Store</span>
              </div>

              <h1 className="text-6xl md:text-8xl font-black mb-6 text-balance leading-[1.1] tracking-tight">
                <span className="bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
                  Xtreem Mobiles
                </span>
                <br />
                <span className="text-foreground/90">Salem</span>
              </h1>

              <p className="text-xl md:text-2xl text-foreground/70 mb-12 text-pretty leading-relaxed max-w-3xl font-medium">
                Your trusted destination for premium certified pre-owned iPhones. Every device thoroughly tested with
                warranty and quality guarantee.
              </p>

              <div className="flex flex-wrap gap-6 mb-16">
                <Link href="/catalog">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-110 text-xl px-10 py-7 h-auto rounded-full font-bold"
                  >
                    Browse Catalog
                    <ArrowRight className="ml-3 size-6" />
                  </Button>
                </Link>
                {settings.whatsapp && (
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-foreground/20 bg-white/50 backdrop-blur-xl text-foreground hover:bg-white transition-all hover:scale-110 text-xl px-10 py-7 h-auto rounded-full font-bold shadow-xl"
                    asChild
                  >
                    <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer">
                      WhatsApp Us
                    </a>
                  </Button>
                )}
              </div>

              <div className="flex flex-wrap gap-8 items-center justify-center md:justify-start">
                <div className="flex items-center gap-2 text-foreground/70">
                  <CheckCircle2 className="size-5 text-green-600" />
                  <span className="font-semibold">100% Tested</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/70">
                  <CheckCircle2 className="size-5 text-green-600" />
                  <span className="font-semibold">Quality Guaranteed</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/70">
                  <CheckCircle2 className="size-5 text-green-600" />
                  <span className="font-semibold">Fast Service</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 py-6 overflow-hidden shadow-2xl">
          <CurvedLoop
            marqueeText="🎯 Exclusive Pre-Owned Store • ✅ Certified Quality • 💰 Best Prices in Salem • ⚡ Fast Service • 🔋 100% Tested • "
            speed={2}
            curveAmount={120}
            className="curved-loop-premium"
          />
        </section>

        <section className="py-24 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full mb-6 font-bold text-sm shadow-lg">
                <TrendingUp className="size-4" />
                FEATURED PHONES
              </div>
              <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
                Top Picks This Week
              </h2>
              <p className="text-xl text-foreground/70 max-w-2xl mx-auto text-pretty">
                Handpicked premium devices with the best value and condition
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {featuredPhones.map((phone) => (
                <PhoneCard key={phone.id} phone={phone} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/catalog">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all hover:scale-105 text-lg px-8 py-6 h-auto rounded-full font-bold shadow-lg bg-transparent"
                >
                  View All Phones
                  <ArrowRight className="ml-2 size-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-purple-100 to-teal-100" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-black mb-6 text-foreground">Why Choose Xtreem Mobiles?</h2>
              <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
                The most trusted name in refurbished iPhones across Salem
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="relative bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border border-white/50">
                  <div className="size-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:scale-110 transition-transform">
                    <Shield className="size-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground text-center">100% Certified</h3>
                  <p className="text-foreground/70 text-base leading-relaxed text-center">
                    Every device thoroughly tested and certified. Full quality guarantee with warranty on all phones.
                  </p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-blue-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="relative bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border border-white/50">
                  <div className="size-20 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:scale-110 transition-transform">
                    <Zap className="size-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground text-center">Real-Time Updates</h3>
                  <p className="text-foreground/70 text-base leading-relaxed text-center">
                    Live inventory tracking. See exactly what's available right now with instant updates.
                  </p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="relative bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border border-white/50">
                  <div className="size-20 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:scale-110 transition-transform">
                    <Sparkles className="size-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground text-center">Best Value</h3>
                  <p className="text-foreground/70 text-base leading-relaxed text-center">
                    Premium quality at fair prices. Save big without compromising on quality or service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-pulse" />
            <div
              className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-pulse"
              style={{ animationDelay: "1.5s" }}
            />
          </div>

          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 text-balance leading-tight">
              Ready to Find Your Perfect iPhone?
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-14 max-w-3xl mx-auto text-pretty leading-relaxed">
              Browse our complete catalog of premium refurbished iPhones. Updated in real-time with instant
              availability.
            </p>
            <Link href="/catalog">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-white/90 shadow-2xl hover:shadow-white/50 transition-all hover:scale-110 text-2xl px-14 py-8 h-auto rounded-full font-black"
              >
                View All Phones
                <ArrowRight className="ml-4 size-7" />
              </Button>
            </Link>
          </div>
        </section>

        <footer className="border-t border-border/50 bg-white/50 backdrop-blur-xl py-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="size-14 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-xl">
                  <span className="text-3xl">📱</span>
                </div>
                <div>
                  <div className="font-black text-2xl text-foreground">Xtreem Mobiles</div>
                  <div className="text-sm text-foreground/60 font-semibold">Salem</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-8 text-sm font-semibold text-foreground/70">
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Home
                </Link>
                <Link href="/catalog" className="hover:text-blue-600 transition-colors">
                  Catalog
                </Link>
                <Link href="/about" className="hover:text-blue-600 transition-colors">
                  About
                </Link>
                <Link href="/contact" className="hover:text-blue-600 transition-colors">
                  Contact
                </Link>
              </div>
            </div>
            <div className="text-center pt-8 border-t border-border/50">
              <p className="text-sm text-foreground/60 font-medium">
                © 2026 Xtreem Mobiles Salem. Your exclusive pre-owned iPhone destination.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
