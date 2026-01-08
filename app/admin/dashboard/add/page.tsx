"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function AddPhonePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    model: "",
    storage: "",
    color: "",
    batteryHealth: "",
    condition: "",
    price: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    toast({
      title: "Phone added successfully!",
      description: `${formData.model} has been added to inventory.`,
    })

    setTimeout(() => {
      router.push("/admin/dashboard")
    }, 1000)
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5">
      <header className="border-b border-border sticky top-0 bg-gradient-to-r from-primary via-accent-emphasis to-secondary-emphasis backdrop-blur-sm z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/admin/dashboard" className="flex items-center gap-3 group">
            <div className="size-12 rounded-xl bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <span className="text-3xl">📱</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-white leading-none">Xtreem Mobiles</span>
              <span className="text-xs text-white/80">Add New Phone</span>
            </div>
          </Link>
          <Button variant="ghost" size="sm" asChild className="text-white hover:bg-white/20">
            <Link href="/admin/dashboard">
              <ArrowLeft className="size-4 mr-2" />
              Back
            </Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-accent-emphasis bg-clip-text text-transparent">
            Add New Phone
          </h1>
          <p className="text-muted-foreground text-lg">Enter the details for the refurbished iPhone</p>
        </div>

        <Card className="p-8 border-2 hover:border-primary/30 transition-all shadow-xl bg-gradient-to-br from-card to-accent/5">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="model" className="text-base font-semibold">
                iPhone Model*
              </Label>
              <Input
                id="model"
                placeholder="e.g., iPhone 14 Pro"
                value={formData.model}
                onChange={(e) => handleChange("model", e.target.value)}
                required
                className="border-2 focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="storage" className="text-base font-semibold">
                  Storage*
                </Label>
                <Select value={formData.storage} onValueChange={(value) => handleChange("storage", value)}>
                  <SelectTrigger className="border-2 focus:border-primary">
                    <SelectValue placeholder="Select storage" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="64GB">64GB</SelectItem>
                    <SelectItem value="128GB">128GB</SelectItem>
                    <SelectItem value="256GB">256GB</SelectItem>
                    <SelectItem value="512GB">512GB</SelectItem>
                    <SelectItem value="1TB">1TB</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="color" className="text-base font-semibold">
                  Color*
                </Label>
                <Input
                  id="color"
                  placeholder="e.g., Deep Purple"
                  value={formData.color}
                  onChange={(e) => handleChange("color", e.target.value)}
                  required
                  className="border-2 focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="batteryHealth" className="text-base font-semibold">
                  Battery Health (%)*
                </Label>
                <Input
                  id="batteryHealth"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="e.g., 95"
                  value={formData.batteryHealth}
                  onChange={(e) => handleChange("batteryHealth", e.target.value)}
                  required
                  className="border-2 focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="condition" className="text-base font-semibold">
                  Condition*
                </Label>
                <Select value={formData.condition} onValueChange={(value) => handleChange("condition", value)}>
                  <SelectTrigger className="border-2 focus:border-primary">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Excellent">Excellent</SelectItem>
                    <SelectItem value="Very Good">Very Good</SelectItem>
                    <SelectItem value="Good">Good</SelectItem>
                    <SelectItem value="Fair">Fair</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price" className="text-base font-semibold">
                Price (INR)*
              </Label>
              <Input
                id="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="e.g., 50000"
                value={formData.price}
                onChange={(e) => handleChange("price", e.target.value)}
                required
                className="border-2 focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-base font-semibold">
                Description*
              </Label>
              <Textarea
                id="description"
                placeholder="Describe the phone's condition and any notable features..."
                rows={4}
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                required
                className="border-2 focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="images" className="text-base font-semibold">
                Images
              </Label>
              <Input id="images" type="file" accept="image/*" multiple className="cursor-pointer border-2" />
              <p className="text-sm text-muted-foreground">Upload up to 5 images (Front, back, sides, screen)</p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                size="lg"
                className="flex-1 bg-gradient-to-r from-primary to-accent-emphasis hover:shadow-lg transition-all hover:scale-105"
              >
                Add Phone
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => router.push("/admin/dashboard")}
                className="border-2 hover:border-primary"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
