"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, LogOut, Copy, ExternalLink, Edit, Trash2, Settings } from "lucide-react"
import type { Phone } from "@/types"
import { useToast } from "@/hooks/use-toast"

export default function AdminDashboard() {
  const [phones, setPhones] = useState<Phone[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  const fetchPhones = async () => {
    try {
      const res = await fetch("/api/phones")
      const data = await res.json()
      setPhones(data)
    } catch (error) {
      toast({
        title: "Error fetching phones",
        description: "Could not load inventory data",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchPhones()
  }, [])

  const filteredPhones = phones.filter(
    (phone) =>
      phone.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      phone.color.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleMarkAsSold = async (id: string, model: string) => {
    try {
      const res = await fetch("/api/phones", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: "sold" }),
      })
      if (!res.ok) throw new Error("Failed to update")

      await fetchPhones()
      toast({
        title: "Marked as sold!",
        description: `${model} has been marked as sold successfully.`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update phone status",
        variant: "destructive",
      })
    }
  }

  const handleDelete = async (id: string, model: string) => {
    if (confirm("Are you sure you want to delete this listing?")) {
      try {
        const res = await fetch(`/api/phones?id=${id}`, { method: "DELETE" })
        if (!res.ok) throw new Error("Failed to delete")

        await fetchPhones()
        toast({
          title: "Listing deleted!",
          description: `${model} has been removed from inventory.`,
          variant: "destructive",
        })
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete phone",
          variant: "destructive",
        })
      }
    }
  }

  const copyLink = (id: string, model: string) => {
    const url = `${window.location.origin}/phone/${id}`
    navigator.clipboard.writeText(url)
    toast({
      title: "Link copied!",
      description: `${model} link copied to clipboard.`,
    })
  }

  const copyCatalogLink = () => {
    const url = `${window.location.origin}/catalog`
    navigator.clipboard.writeText(url)
    toast({
      title: "Catalog link copied!",
      description: "Master catalog link copied to clipboard.",
    })
  }

  const availableCount = phones.filter((p) => p.status === "available").length
  const soldCount = phones.filter((p) => p.status === "sold").length

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5">
      <header className="border-b border-border sticky top-0 bg-gradient-to-r from-primary via-accent-emphasis to-secondary-emphasis backdrop-blur-sm z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="size-12 rounded-xl bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📱</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-white leading-none">Xtreem Mobiles</span>
                <span className="text-xs text-white/80">Admin Dashboard</span>
              </div>
            </Link>
          </div>
          <Button
            variant="secondary"
            size="sm"
            asChild
            className="bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm border border-white/30"
          >
            <Link href="/admin">
              <LogOut className="size-4 mr-2" />
              Logout
            </Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-2 hover:border-primary/30 transition-all hover:shadow-xl bg-gradient-to-br from-card to-accent/5">
            <div className="text-sm text-muted-foreground mb-2 font-medium">Total Inventory</div>
            <div className="text-5xl font-bold bg-gradient-to-r from-primary to-accent-emphasis bg-clip-text text-transparent">
              {phones.length}
            </div>
          </Card>
          <Card className="p-6 border-2 hover:border-green-500/30 transition-all hover:shadow-xl bg-gradient-to-br from-card to-green-500/5">
            <div className="text-sm text-muted-foreground mb-2 font-medium">Available</div>
            <div className="text-5xl font-bold text-green-600">{availableCount}</div>
          </Card>
          <Card className="p-6 border-2 hover:border-muted transition-all hover:shadow-xl bg-gradient-to-br from-card to-muted/20">
            <div className="text-sm text-muted-foreground mb-2 font-medium">Sold</div>
            <div className="text-5xl font-bold text-muted-foreground">{soldCount}</div>
          </Card>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search phones..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 border-2 focus:border-primary"
            />
          </div>
          <Button
            onClick={copyCatalogLink}
            variant="outline"
            className="border-2 hover:border-primary hover:bg-primary/5 bg-transparent"
          >
            <Copy className="size-4 mr-2" />
            Copy Catalog Link
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-2 hover:border-primary hover:bg-primary/5 bg-transparent"
          >
            <Link href="/admin/settings">
              <Settings className="size-4 mr-2" />
              Settings
            </Link>
          </Button>
          <Button
            asChild
            className="bg-gradient-to-r from-primary to-accent-emphasis hover:shadow-lg transition-all hover:scale-105"
          >
            <Link href="/admin/dashboard/add">
              <Plus className="size-4 mr-2" />
              Add Phone
            </Link>
          </Button>
        </div>

        {/* Phone List */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="text-center py-20 text-muted-foreground">Loading inventory...</div>
          ) : filteredPhones.length > 0 ? (
            filteredPhones.map((phone) => (
              <Card
                key={phone.id}
                className="p-6 border-2 hover:border-primary/30 transition-all hover:shadow-xl bg-gradient-to-br from-card to-accent/5"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="size-24 rounded-xl bg-gradient-to-br from-muted to-accent/10 flex-shrink-0 overflow-hidden border-2 border-border">
                    <img
                      src={phone.images[0] || "/placeholder.svg"}
                      alt={phone.model}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-xl">{phone.model}</h3>
                          <Badge
                            variant={phone.status === "available" ? "default" : "secondary"}
                            className={
                              phone.status === "available"
                                ? "bg-green-500 hover:bg-green-500 text-white"
                                : "bg-muted text-muted-foreground"
                            }
                          >
                            {phone.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {phone.storage} • {phone.color} • {phone.batteryHealth}% Battery • {phone.condition}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent-emphasis bg-clip-text text-transparent">
                          ₹{phone.price.toLocaleString("en-IN")}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyLink(phone.id, phone.model)}
                        className="border-2 hover:border-primary hover:bg-primary/5"
                      >
                        <Copy className="size-3 mr-1" />
                        Copy Link
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="border-2 hover:border-accent-emphasis hover:bg-accent-emphasis/5 bg-transparent"
                      >
                        <a href={`/phone/${phone.id}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="size-3 mr-1" />
                          View
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="border-2 hover:border-secondary-emphasis hover:bg-secondary-emphasis/5 bg-transparent"
                      >
                        <Link href={`/admin/dashboard/edit/${phone.id}`}>
                          <Edit className="size-3 mr-1" />
                          Edit
                        </Link>
                      </Button>
                      {phone.status === "available" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleMarkAsSold(phone.id, phone.model)}
                          className="border-2 hover:border-green-500 hover:bg-green-500/10"
                        >
                          Mark as Sold
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(phone.id, phone.model)}
                        className="border-2 text-destructive hover:border-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="size-3 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-12 text-center border-2">
              <div className="text-6xl mb-4">📱</div>
              <p className="text-lg text-muted-foreground">No phones found matching your search</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

