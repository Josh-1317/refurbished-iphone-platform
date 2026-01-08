import { NextResponse } from "next/server"
import { getPhones, addPhone, updatePhone, deletePhone } from "@/lib/db"
import type { Phone } from "@/types"

export async function GET() {
    const phones = await getPhones()
    return NextResponse.json(phones)
}

export async function POST(request: Request) {
    const body = await request.json()
    const newPhone: Phone = {
        ...body,
        id: Math.random().toString(36).substr(2, 9), // Simple ID generation
    }
    await addPhone(newPhone)
    return NextResponse.json(newPhone)
}

export async function PUT(request: Request) {
    const body = await request.json()
    const { id, ...updates } = body

    if (!id) {
        return NextResponse.json({ error: "ID is required" }, { status: 400 })
    }

    await updatePhone(id, updates)
    return NextResponse.json({ success: true })
}

export async function DELETE(request: Request) {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
        return NextResponse.json({ error: "ID is required" }, { status: 400 })
    }

    await deletePhone(id)
    return NextResponse.json({ success: true })
}
