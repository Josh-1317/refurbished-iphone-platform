import { Shield, Award, Users, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-accent-emphasis to-secondary-emphasis py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white text-center mb-6">About Xtreem Mobiles</h1>
          <p className="text-xl text-white/90 text-center max-w-2xl mx-auto">
            Your trusted partner in premium refurbished iPhones since day one.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-primary to-accent-emphasis bg-clip-text text-transparent">
              Our Story
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Xtreem Mobiles was founded with a simple mission: make premium refurbished iPhones accessible to everyone
              while maintaining the highest quality standards. We believe everyone deserves access to reliable,
              high-quality technology without breaking the bank.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Every device that comes through our doors undergoes rigorous testing and certification. We don't just
              check if it works—we ensure it meets our exacting standards for performance, battery health, and cosmetic
              condition.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-accent/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-primary to-accent-emphasis bg-clip-text text-transparent">
            What Sets Us Apart
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="flex gap-6">
              <div className="size-16 rounded-2xl bg-gradient-to-br from-primary to-accent-emphasis flex items-center justify-center flex-shrink-0">
                <Shield className="size-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Quality Guarantee</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every phone is thoroughly tested, certified, and comes with our quality guarantee. We stand behind
                  every device we sell.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="size-16 rounded-2xl bg-gradient-to-br from-secondary-emphasis to-accent-emphasis flex items-center justify-center flex-shrink-0">
                <Award className="size-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Honest Pricing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  No hidden fees, no surprises. Our prices reflect the true condition and value of each device with
                  complete transparency.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="size-16 rounded-2xl bg-gradient-to-br from-accent-emphasis to-primary flex items-center justify-center flex-shrink-0">
                <Users className="size-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Customer First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Your satisfaction is our priority. We're here to help you find the perfect device and answer any
                  questions you have.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="size-16 rounded-2xl bg-gradient-to-br from-primary to-secondary-emphasis flex items-center justify-center flex-shrink-0">
                <Heart className="size-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Sustainable Choice</h3>
                <p className="text-muted-foreground leading-relaxed">
                  By choosing refurbished, you're making an environmentally conscious decision that reduces electronic
                  waste.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-primary via-accent-emphasis to-secondary-emphasis">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Join Thousands of Happy Customers</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Experience the Xtreem Mobiles difference. Quality, honesty, and value in every device.
          </p>
        </div>
      </section>
    </div>
  )
}
