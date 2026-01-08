import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Battery, Smartphone, Palette, HardDrive, Check } from "lucide-react"
import { ImageCarousel } from "@/components/image-carousel"
import type { Phone } from "@/types"

import { getPhone } from "@/lib/db"

export default async function PhoneDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const phone = await getPhone(id)

  if (!phone) {
    notFound()
  }

  if (phone.status === "sold") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-accent/10 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center border-2">
          <div className="size-20 rounded-full bg-gradient-to-br from-muted to-accent/20 mx-auto mb-4 flex items-center justify-center">
            <Smartphone className="size-10 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Device Sold</h1>
          <p className="text-muted-foreground mb-6">
            This {phone.model} has been sold. Check out our other available devices.
          </p>
          <Button asChild className="w-full bg-gradient-to-r from-primary to-accent-emphasis">
            <Link href="/">View Available Phones</Link>
          </Button>
        </Card>
      </div>
    )
  }

  const whatsappMessage = `Hi! I'm interested in the ${phone.model} (${phone.storage}, ${phone.color}) listed at ₹${phone.price.toLocaleString("en-IN")}.`
  const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5">
      {/* Header */}


      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <ImageCarousel images={phone.images} model={phone.model} color={phone.color} />
          </div>

          {/* Phone Details */}
          <div className="space-y-6">
            <div>
              <Badge className="mb-4 bg-green-500 text-white">Available Now</Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent-emphasis bg-clip-text text-transparent">
                {phone.model}
              </h1>
              <p className="text-muted-foreground leading-relaxed">{phone.description}</p>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold bg-gradient-to-r from-primary to-accent-emphasis bg-clip-text text-transparent">
                ₹{phone.price.toLocaleString("en-IN")}
              </span>
              <span className="text-muted-foreground">INR</span>
            </div>

            {/* Specifications */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-muted/50 to-accent/5 border border-border hover:border-primary/30 transition-colors">
                <HardDrive className="size-5 text-primary" />
                <div className="flex-1">
                  <div className="text-sm text-muted-foreground">Storage</div>
                  <div className="font-semibold">{phone.storage}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-muted/50 to-accent/5 border border-border hover:border-primary/30 transition-colors">
                <Palette className="size-5 text-secondary-emphasis" />
                <div className="flex-1">
                  <div className="text-sm text-muted-foreground">Color</div>
                  <div className="font-semibold">{phone.color}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-muted/50 to-accent/5 border border-border hover:border-primary/30 transition-colors">
                <Battery className="size-5 text-accent-emphasis" />
                <div className="flex-1">
                  <div className="text-sm text-muted-foreground">Battery Health</div>
                  <div className="font-semibold">{phone.batteryHealth}%</div>
                  <div className="mt-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${phone.batteryHealth >= 90
                        ? "bg-green-500"
                        : phone.batteryHealth >= 80
                          ? "bg-yellow-500"
                          : "bg-orange-500"
                        }`}
                      style={{ width: `${phone.batteryHealth}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-muted/50 to-accent/5 border border-border hover:border-primary/30 transition-colors">
                <Check className="size-5 text-green-600" />
                <div className="flex-1">
                  <div className="text-sm text-muted-foreground">Condition</div>
                  <div className="font-semibold">{phone.condition}</div>
                </div>
              </div>

              {/* Warranty Information */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-muted/50 to-accent/5 border border-border hover:border-primary/30 transition-colors">
                <Check className="size-5 text-green-600" />
                <div className="flex-1">
                  <div className="text-sm text-muted-foreground">Warranty</div>
                  <div className="font-semibold">{phone.warranty}</div>
                </div>
              </div>

              {/* Accessory Kit Information */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-muted/50 to-accent/5 border border-border hover:border-primary/30 transition-colors">
                <Check className="size-5 text-green-600" />
                <div className="flex-1">
                  <div className="text-sm text-muted-foreground">Accessory Kit</div>
                  <div className="font-semibold">{phone.accessoryKit}</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-3 pt-4">
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
                asChild
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  💬 Enquire on WhatsApp
                </a>
              </Button>
              <p className="text-sm text-muted-foreground text-center text-pretty">
                Fast response guaranteed. This device is currently available.
              </p>
            </div>

            {/* Trust Indicators */}
            <Card className="p-5 bg-gradient-to-br from-accent/10 to-primary/5 border-2 border-primary/10">
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Check className="size-5 text-green-600" />
                  <span className="font-medium">Fully tested & certified</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="size-5 text-green-600" />
                  <span className="font-medium">30-day warranty included</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="size-5 text-green-600" />
                  <span className="font-medium">Original accessories when available</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
