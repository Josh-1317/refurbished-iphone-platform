"use client"

import { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PhoneCard } from "@/components/phone-card"
import { SearchBar } from "@/components/search-bar"
import { FilterPanel } from "@/components/filter-panel"
import type { Phone, FilterOptions } from "@/types"
import { SlidersHorizontal } from "lucide-react"


function CatalogContent() {
  const [phones, setPhones] = useState<Phone[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterPanelOpen, setFilterPanelOpen] = useState(false)
  const [filters, setFilters] = useState<FilterOptions>({
    models: [],
    storages: [],
    priceRange: [0, 500000],
    batteryRange: [0, 100],
    conditions: [],
    colors: [],
  })

  useEffect(() => {
    async function fetchPhones() {
      try {
        const res = await fetch("/api/phones")
        const data = await res.json()
        setPhones(data)
      } catch (error) {
        console.error("Failed to fetch phones", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchPhones()
  }, [])

  const availablePhones = phones.filter(p => p.status === 'available')

  const filteredPhones = availablePhones.filter((phone) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const matchesSearch =
        phone.model.toLowerCase().includes(query) ||
        phone.color.toLowerCase().includes(query) ||
        phone.storage.toLowerCase().includes(query)
      if (!matchesSearch) return false
    }

    if (filters.models.length > 0 && !filters.models.includes(phone.model)) return false
    if (filters.storages.length > 0 && !filters.storages.includes(phone.storage)) return false
    if (phone.price < filters.priceRange[0] || phone.price > filters.priceRange[1]) return false
    if (phone.batteryHealth < filters.batteryRange[0] || phone.batteryHealth > filters.batteryRange[1]) return false
    if (filters.conditions.length > 0 && !filters.conditions.includes(phone.condition)) return false
    if (filters.colors.length > 0 && !filters.colors.includes(phone.color)) return false

    return true
  })

  return (
    <div className="min-h-screen bg-background">


      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary-emphasis bg-clip-text text-transparent">
              Available Now
            </h1>
            <p className="text-muted-foreground text-lg text-pretty mb-6">
              All phones below are currently in stock. Links update instantly when sold.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
              </div>
              <Button
                variant="outline"
                onClick={() => setFilterPanelOpen(!filterPanelOpen)}
                className="sm:w-auto border-2 hover:border-primary"
              >
                <SlidersHorizontal className="size-4 mr-2" />
                Filters
                {(filters.models.length > 0 ||
                  filters.storages.length > 0 ||
                  filters.conditions.length > 0 ||
                  filters.colors.length > 0) && (
                    <span className="ml-2 size-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      {filters.models.length +
                        filters.storages.length +
                        filters.conditions.length +
                        filters.colors.length}
                    </span>
                  )}
              </Button>
            </div>

            {filterPanelOpen && (
              <FilterPanel
                filters={filters}
                onFiltersChange={setFilters}
                onClose={() => setFilterPanelOpen(false)}
                availablePhones={availablePhones}
              />
            )}

            <div className="text-sm text-muted-foreground">
              Showing {filteredPhones.length} of {availablePhones.length} devices
            </div>
          </div>

          {filteredPhones.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPhones.map((phone) => (
                <PhoneCard key={phone.id} phone={phone} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No devices found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your search or filters</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setFilters({
                    models: [],
                    storages: [],
                    priceRange: [0, 500000],
                    batteryRange: [0, 100],
                    conditions: [],
                    colors: [],
                  })
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-border bg-gradient-to-r from-muted/50 to-accent/5 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-gradient-to-br from-primary to-accent-emphasis flex items-center justify-center">
                <span className="text-2xl">📱</span>
              </div>
              <span className="font-bold text-xl">Xtreem Mobiles</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 Xtreem Mobiles. Premium refurbished iPhones you can trust.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function CatalogPage() {
  return (
    <Suspense fallback={null}>
      <CatalogContent />
    </Suspense>
  )
}
