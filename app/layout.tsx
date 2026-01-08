import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import CardNav from "@/components/card-nav"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Xtreem Mobiles Salem - Exclusive Pre-Owned iPhones",
  description:
    "Quality certified refurbished iPhones at honest prices. Real-time availability, thoroughly tested devices. Based in Salem.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

import { getSettings } from "@/lib/db"

// ... imports

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const settings = await getSettings()

  const navItems = [
    {
      label: "Explore",
      bgColor: "linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)",
      textColor: "#fff",
      links: [
        { label: "Browse Catalog", href: "/catalog", ariaLabel: "Browse our iPhone catalog" },
        { label: "Latest Arrivals", href: "/catalog", ariaLabel: "View latest arrivals" },
        { label: "Best Deals", href: "/catalog", ariaLabel: "See best deals" },
      ],
    },
    {
      label: "Company",
      bgColor: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)",
      textColor: "#fff",
      links: [
        { label: "About Us", href: "/about", ariaLabel: "Learn about Xtreem Mobiles" },
        { label: "Our Process", href: "/about", ariaLabel: "See our refurbishment process" },
        { label: "Why Choose Us", href: "/about", ariaLabel: "Why choose Xtreem Mobiles" },
      ],
    },
    {
      label: "Support",
      bgColor: "linear-gradient(135deg, #14B8A6 0%, #2DD4BF 100%)",
      textColor: "#fff",
      links: [
        { label: "Contact Us", href: "/contact", ariaLabel: "Contact Xtreem Mobiles" },
        { label: "WhatsApp", href: `https://wa.me/${settings.whatsapp}`, ariaLabel: "Chat on WhatsApp" },
        { label: "Admin Portal", href: "/admin", ariaLabel: "Access admin dashboard" },
      ],
    },
  ]

  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <CardNav
          logo="/xtreem-mobiles-logo.png"
          logoAlt="Xtreem Mobiles Salem"
          items={navItems}
          baseColor="#ffffff"
          menuColor="#111"
          buttonBgColor="#111"
          buttonTextColor="#fff"
        />
        <div className="pt-24">{children}</div>
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
