"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { Phone } from "@/types"

export default function EditPhonePage() {
    const router = useRouter()
    const params = useParams()
    const { toast } = useToast()
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [phone, setPhone] = useState<Phone | null>(null)

    useEffect(() => {
        async function fetchPhone() {
            try {
                const res = await fetch("/api/phones")
                const data: Phone[] = await res.json()
                const found = data.find((p) => p.id === params.id)
                if (found) {
                    setPhone(found)
                } else {
                    toast({
                        title: "Error",
                        description: "Phone not found",
                        variant: "destructive",
                    })
                    router.push("/admin/dashboard")
                }
            } catch (error) {
                console.error("Failed to fetch phone", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchPhone()
    }, [params.id, router, toast])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!phone) return

        setIsSaving(true)
        try {
            const res = await fetch("/api/phones", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(phone),
            })

            if (!res.ok) throw new Error("Failed to update")

            toast({
                title: "Success",
                description: "Phone updated successfully",
            })
            router.push("/admin/dashboard")
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update phone",
                variant: "destructive",
            })
        } finally {
            setIsSaving(false)
        }
    }

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>
    }

    if (!phone) return null

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-4 md:p-8">
            <div className="max-w-3xl mx-auto">
                <div className="mb-6 flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href="/admin/dashboard">
                            <ArrowLeft className="size-4" />
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold">Edit Phone</h1>
                </div>

                <Card className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="model">Model</Label>
                                <Input
                                    id="model"
                                    value={phone.model}
                                    onChange={(e) => setPhone({ ...phone, model: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="price">Price (INR)</Label>
                                <Input
                                    id="price"
                                    type="number"
                                    value={phone.price}
                                    onChange={(e) => setPhone({ ...phone, price: Number(e.target.value) })}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="storage">Storage</Label>
                                <Select
                                    value={phone.storage}
                                    onValueChange={(value) => setPhone({ ...phone, storage: value })}
                                >
                                    <SelectTrigger>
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
                                <Label htmlFor="color">Color</Label>
                                <Input
                                    id="color"
                                    value={phone.color}
                                    onChange={(e) => setPhone({ ...phone, color: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="condition">Condition</Label>
                                <Select
                                    value={phone.condition}
                                    onValueChange={(value) => setPhone({ ...phone, condition: value })}
                                >
                                    <SelectTrigger>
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

                            <div className="space-y-2">
                                <Label htmlFor="batteryHealth">Battery Health (%)</Label>
                                <Input
                                    id="batteryHealth"
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={phone.batteryHealth}
                                    onChange={(e) => setPhone({ ...phone, batteryHealth: Number(e.target.value) })}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="status">Status</Label>
                                <Select
                                    value={phone.status}
                                    onValueChange={(value) => setPhone({ ...phone, status: value as "available" | "sold" | "reserved" })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="available">Available</SelectItem>
                                        <SelectItem value="sold">Sold</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                value={phone.description}
                                onChange={(e) => setPhone({ ...phone, description: e.target.value })}
                                rows={4}
                                required
                            />
                        </div>

                        <div className="flex justify-end gap-4">
                            <Button type="button" variant="outline" asChild>
                                <Link href="/admin/dashboard">Cancel</Link>
                            </Button>
                            <Button type="submit" disabled={isSaving} className="bg-gradient-to-r from-primary to-accent-emphasis">
                                <Save className="size-4 mr-2" />
                                {isSaving ? "Saving..." : "Save Changes"}
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    )
}
