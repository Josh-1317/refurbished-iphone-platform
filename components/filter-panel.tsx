"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { X } from "lucide-react"
import type { Phone, FilterOptions } from "@/types"

interface FilterPanelProps {
  filters: FilterOptions
  onFiltersChange: (filters: FilterOptions) => void
  onClose: () => void
  availablePhones: Phone[]
}

export function FilterPanel({ filters, onFiltersChange, onClose, availablePhones }: FilterPanelProps) {
  // Extract unique values from available phones
  const uniqueModels = Array.from(new Set(availablePhones.map((p) => p.model))).sort()
  const uniqueStorages = Array.from(new Set(availablePhones.map((p) => p.storage))).sort()
  const uniqueConditions = Array.from(new Set(availablePhones.map((p) => p.condition))).sort()
  const uniqueColors = Array.from(new Set(availablePhones.map((p) => p.color))).sort()

  const handleArrayFilterToggle = (key: keyof FilterOptions, value: string) => {
    const currentArray = filters[key] as string[]
    const newArray = currentArray.includes(value)
      ? currentArray.filter((item) => item !== value)
      : [...currentArray, value]

    onFiltersChange({ ...filters, [key]: newArray })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      models: [],
      storages: [],
      priceRange: [0, 500000],
      batteryRange: [0, 100],
      conditions: [],
      colors: [],
    })
  }

  const hasActiveFilters =
    filters.models.length > 0 ||
    filters.storages.length > 0 ||
    filters.conditions.length > 0 ||
    filters.colors.length > 0 ||
    filters.priceRange[0] !== 0 ||
    filters.priceRange[1] !== 500000 ||
    filters.batteryRange[0] !== 0 ||
    filters.batteryRange[1] !== 100

  return (
    <Card className="p-6 mb-6 border-2 border-primary/20 bg-gradient-to-br from-accent/5 to-primary/5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Filter Options</h3>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters}>
              Clear All
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="size-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Model Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-foreground">Model</Label>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
            {uniqueModels.map((model) => (
              <div key={model} className="flex items-center gap-2">
                <Checkbox
                  id={`model-${model}`}
                  checked={filters.models.includes(model)}
                  onCheckedChange={() => handleArrayFilterToggle("models", model)}
                />
                <Label htmlFor={`model-${model}`} className="text-sm cursor-pointer">
                  {model}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Storage Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-foreground">Storage</Label>
          <div className="space-y-2">
            {uniqueStorages.map((storage) => (
              <div key={storage} className="flex items-center gap-2">
                <Checkbox
                  id={`storage-${storage}`}
                  checked={filters.storages.includes(storage)}
                  onCheckedChange={() => handleArrayFilterToggle("storages", storage)}
                />
                <Label htmlFor={`storage-${storage}`} className="text-sm cursor-pointer">
                  {storage}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Condition Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-foreground">Condition</Label>
          <div className="space-y-2">
            {uniqueConditions.map((condition) => (
              <div key={condition} className="flex items-center gap-2">
                <Checkbox
                  id={`condition-${condition}`}
                  checked={filters.conditions.includes(condition)}
                  onCheckedChange={() => handleArrayFilterToggle("conditions", condition)}
                />
                <Label htmlFor={`condition-${condition}`} className="text-sm cursor-pointer">
                  {condition}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Color Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-foreground">Color</Label>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
            {uniqueColors.map((color) => (
              <div key={color} className="flex items-center gap-2">
                <Checkbox
                  id={`color-${color}`}
                  checked={filters.colors.includes(color)}
                  onCheckedChange={() => handleArrayFilterToggle("colors", color)}
                />
                <Label htmlFor={`color-${color}`} className="text-sm cursor-pointer">
                  {color}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-foreground">
            Price Range: ₹{filters.priceRange[0].toLocaleString('en-IN')} - ₹{filters.priceRange[1].toLocaleString('en-IN')}
          </Label>
          <Slider
            value={filters.priceRange}
            onValueChange={(value) => onFiltersChange({ ...filters, priceRange: value as [number, number] })}
            min={0}
            max={500000}
            step={1000}
            className="mt-2"
          />
        </div>

        {/* Battery Health Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-foreground">
            Battery Health: {filters.batteryRange[0]}% - {filters.batteryRange[1]}%
          </Label>
          <Slider
            value={filters.batteryRange}
            onValueChange={(value) => onFiltersChange({ ...filters, batteryRange: value as [number, number] })}
            min={0}
            max={100}
            step={5}
            className="mt-2"
          />
        </div>
      </div>
    </Card>
  )
}
