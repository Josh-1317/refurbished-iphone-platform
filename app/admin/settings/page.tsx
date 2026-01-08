"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
    const { toast } = useToast()
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [settings, setSettings] = useState({
        whatsapp: "",
        phone: "",
        email: "",
    })

    useEffect(() => {
        async function fetchSettings() {
            try {
                const res = await fetch("/api/settings")
                const data = await res.json()
                setSettings(data)
            } catch (error) {
                toast({
                    title: "Error",
                    description: "Failed to load settings",
                    variant: "destructive",
                })
            } finally {
                setIsLoading(false)
            }
        }
        fetchSettings()
    }, [toast])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSaving(true)

        try {
            const res = await fetch("/api/settings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(settings),
            })

            if (!res.ok) throw new Error("Failed to save")

            toast({
                title: "Success",
                description: "Settings saved successfully",
            })
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to save settings",
                variant: "destructive",
            })
        } finally {
            setIsSaving(false)
        }
    }

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-accent/5">
            <header className="border-b border-border sticky top-0 bg-gradient-to-r from-primary via-accent-emphasis to-secondary-emphasis backdrop-blur-sm z-50 shadow-lg">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/admin/dashboard" className="flex items-center gap-3 group">
                            <div className="size-12 rounded-xl bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <span className="text-3xl">⚙️</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-xl text-white leading-none">Xtreem Mobiles</span>
                                <span className="text-xs text-white/80">Settings</span>
                            </div>
                        </Link>
                    </div>
                    <Button variant="secondary" size="sm" asChild className="bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm border border-white/30">
                        <Link href="/admin/dashboard">
                            <ArrowLeft className="size-4 mr-2" />
                            Back
                        </Link>
                    </Button>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8 max-w-2xl">
                <Card className="p-8 border-2 hover:border-primary/30 transition-all shadow-xl bg-gradient-to-br from-card to-accent/5">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="whatsapp" className="text-base font-semibold">WhatsApp Number</Label>
                            <Input
                                id="whatsapp"
                                value={settings.whatsapp}
                                onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                                placeholder="e.g. 919952417999"
                                className="border-2 focus:border-primary"
                            />
                            <p className="text-sm text-muted-foreground">Format: Country code + number (no spaces or + symbol for link generation)</p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="phone" className="text-base font-semibold">Phone Number (Display)</Label>
                            <Input
                                id="phone"
                                value={settings.phone}
                                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                                placeholder="e.g. 0995 241 7999"
                                className="border-2 focus:border-primary"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-base font-semibold">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={settings.email}
                                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                                placeholder="e.g. support@xtreemmobiles.com"
                                className="border-2 focus:border-primary"
                            />
                        </div>

                        <Button type="submit" disabled={isSaving} className="w-full bg-gradient-to-r from-primary to-accent-emphasis hover:shadow-lg transition-all hover:scale-105">
                            <Save className="size-4 mr-2" />
                            {isSaving ? "Saving..." : "Save Changes"}
                        </Button>
                    </form>
                </Card>
            </div>
        </div>
    )
}
