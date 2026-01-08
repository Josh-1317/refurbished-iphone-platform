import Link from "next/link"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Battery, Shield, Package, Sparkles } from "lucide-react"
import type { Phone } from "@/types"

interface PhoneCardProps {
  phone: Phone
}

export function PhoneCard({ phone }: PhoneCardProps) {
  const getBatteryColor = (health: number) => {
    if (health >= 90) return "text-green-600"
    if (health >= 80) return "text-yellow-600"
    return "text-orange-600"
  }

  const getConditionColor = (condition: string) => {
    if (condition === "Excellent") return "bg-green-500/10 text-green-700 border-green-500/20"
    if (condition === "Very Good") return "bg-blue-500/10 text-blue-700 border-blue-500/20"
    return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20"
  }

  return (
    <Card className="overflow-hidden group hover:shadow-2xl hover:scale-[1.03] transition-all duration-500 border-2 hover:border-blue-500/50 bg-white/80 backdrop-blur-sm">
      <Link href={`/phone/${phone.id}`}>
        <div className="aspect-square bg-gradient-to-br from-slate-100 via-blue-50 to-purple-50 overflow-hidden relative">
          <Image
            src={phone.images[0] || "/placeholder.svg"}
            alt={`${phone.model} ${phone.color}`}
            width={400}
            height={400}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 right-4">
            <Badge className="bg-green-500 text-white shadow-xl font-bold px-4 py-1.5">Available</Badge>
          </div>
          {phone.price > 100000 && (
            <div className="absolute top-4 left-4">
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-xl font-bold px-4 py-1.5">
                <Sparkles className="size-3 mr-1" />
                Premium
              </Badge>
            </div>
          )}
        </div>
      </Link>

      <div className="p-6 space-y-5">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-black text-xl leading-tight group-hover:text-blue-600 transition-colors">
              {phone.model}
            </h3>
            <Badge variant="outline" className={`shrink-0 border-2 font-bold ${getConditionColor(phone.condition)}`}>
              {phone.condition}
            </Badge>
          </div>
          <p className="text-base text-muted-foreground font-semibold">
            {phone.storage} • {phone.color}
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Battery className={`size-5 ${getBatteryColor(phone.batteryHealth)}`} />
              <span className="font-bold text-foreground">Battery Health</span>
            </div>
            <span className={`font-black text-lg ${getBatteryColor(phone.batteryHealth)}`}>{phone.batteryHealth}%</span>
          </div>
          <div className="h-2.5 bg-muted rounded-full overflow-hidden shadow-inner">
            <div
              className={`h-full rounded-full transition-all shadow-lg ${
                phone.batteryHealth >= 90
                  ? "bg-gradient-to-r from-green-500 to-green-600"
                  : phone.batteryHealth >= 80
                    ? "bg-gradient-to-r from-yellow-500 to-yellow-600"
                    : "bg-gradient-to-r from-orange-500 to-orange-600"
              }`}
              style={{ width: `${phone.batteryHealth}%` }}
            />
          </div>
        </div>

        <div className="space-y-2.5 text-sm bg-slate-50 rounded-xl p-4">
          <div className="flex items-center gap-2.5 text-foreground">
            <Shield className="size-4 text-blue-600" />
            <span className="font-bold">{phone.warranty}</span>
          </div>
          <div className="flex items-center gap-2.5 text-foreground">
            <Package className="size-4 text-purple-600" />
            <span className="font-bold">{phone.accessoryKit}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t-2 border-slate-100">
          <div>
            <div className="text-4xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
              ₹{phone.price.toLocaleString("en-IN")}
            </div>
          </div>
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl hover:shadow-2xl transition-all hover:scale-110 font-bold rounded-full px-5"
          >
            <Link href={`/phone/${phone.id}`}>Details</Link>
          </Button>
        </div>
      </div>
    </Card>
  )
}
