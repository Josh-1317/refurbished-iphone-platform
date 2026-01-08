import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MessageSquare, Phone, MapPin } from "lucide-react"
import { getSettings } from "@/lib/db"

export const dynamic = 'force-dynamic'

export default async function ContactPage() {
  const settings = await getSettings()

  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-accent-emphasis to-secondary-emphasis py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white text-center mb-6">Get In Touch</h1>
          <p className="text-xl text-white/90 text-center max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out through any of these channels.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="p-8">
                <div className="size-16 rounded-2xl bg-gradient-to-br from-primary to-accent-emphasis flex items-center justify-center mb-6">
                  <MessageSquare className="size-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">WhatsApp</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Get instant responses to your questions. Chat with us directly on WhatsApp for the fastest support.
                </p>
                <Button className="w-full bg-gradient-to-r from-primary to-accent-emphasis hover:opacity-90" asChild>
                  <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary-emphasis transition-colors">
              <CardContent className="p-8">
                <div className="size-16 rounded-2xl bg-gradient-to-br from-secondary-emphasis to-accent-emphasis flex items-center justify-center mb-6">
                  <Mail className="size-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Email</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Prefer email? Send us your questions and we'll get back to you within 24 hours.
                </p>
                <Button variant="outline" className="w-full border-2 bg-transparent" asChild>
                  <a href={`mailto:${settings.email}`}>Email Us</a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="border-2">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-8 text-center">Contact Information</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <div className="size-12 rounded-xl bg-gradient-to-br from-primary to-accent-emphasis flex items-center justify-center flex-shrink-0">
                    <Phone className="size-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Phone</h4>
                    <p className="text-muted-foreground">{settings.phone}</p>
                    <p className="text-sm text-muted-foreground mt-1">Mon-Fri, 9AM-6PM EST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="size-12 rounded-xl bg-gradient-to-br from-secondary-emphasis to-accent-emphasis flex items-center justify-center flex-shrink-0">
                    <Mail className="size-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Email</h4>
                    <p className="text-muted-foreground">{settings.email}</p>
                    <p className="text-sm text-muted-foreground mt-1">24/7 support</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 md:col-span-2">
                  <div className="size-12 rounded-xl bg-gradient-to-br from-accent-emphasis to-primary flex items-center justify-center flex-shrink-0">
                    <MapPin className="size-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Address</h4>
                    <p className="text-muted-foreground">123 Tech Street, Suite 456</p>
                    <p className="text-muted-foreground">San Francisco, CA 94102</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-accent/5 to-secondary/5">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-accent-emphasis bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6 text-left">
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="font-bold text-xl mb-3">What's your return policy?</h3>
              <p className="text-muted-foreground leading-relaxed">
                We offer a 30-day return policy on all devices. If you're not completely satisfied, contact us for a
                full refund.
              </p>
            </div>
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="font-bold text-xl mb-3">Do you offer warranties?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Yes! Every device comes with a 90-day warranty covering hardware defects and functionality issues.
              </p>
            </div>
            <div className="bg-background p-6 rounded-lg border">
              <h3 className="font-bold text-xl mb-3">How do you test the devices?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Each device undergoes a comprehensive 50-point inspection including battery health, screen condition,
                camera functionality, and more.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

