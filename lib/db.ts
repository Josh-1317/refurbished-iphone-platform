import fs from "fs/promises"
import path from "path"
import type { Phone } from "@/types"

const dataPath = path.join(process.cwd(), "data", "phones.json")

export async function getPhones(): Promise<Phone[]> {
    try {
        const data = await fs.readFile(dataPath, "utf-8")
        return JSON.parse(data)
    } catch (error) {
        return []
    }
}

export async function savePhones(phones: Phone[]): Promise<void> {
    await fs.writeFile(dataPath, JSON.stringify(phones, null, 2))
}

export async function getPhone(id: string): Promise<Phone | undefined> {
    const phones = await getPhones()
    return phones.find((p) => p.id === id)
}

export async function addPhone(phone: Phone): Promise<void> {
    const phones = await getPhones()
    phones.push(phone)
    await savePhones(phones)
}

export async function updatePhone(id: string, updates: Partial<Phone>): Promise<void> {
    const phones = await getPhones()
    const index = phones.findIndex((p) => p.id === id)
    if (index !== -1) {
        phones[index] = { ...phones[index], ...updates }
        await savePhones(phones)
    }
}

export async function deletePhone(id: string): Promise<void> {
    const phones = await getPhones()
    const newPhones = phones.filter((p) => p.id !== id)
    await savePhones(newPhones)
}

const settingsPath = path.join(process.cwd(), "data", "settings.json")

export interface Settings {
    whatsapp: string
    phone: string
    email: string
}

export async function getSettings(): Promise<Settings> {
    try {
        const data = await fs.readFile(settingsPath, "utf-8")
        return JSON.parse(data)
    } catch (error) {
        return {
            whatsapp: "919952417999",
            phone: "0995 241 7999",
            email: "xtreemmobiles.in@gmail.com"
        }
    }
}

export async function updateSettings(settings: Settings): Promise<void> {
    await fs.writeFile(settingsPath, JSON.stringify(settings, null, 2))
}

