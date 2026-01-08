export type PhoneStatus = "available" | "sold"

export interface Phone {
  id: string
  model: string
  storage: string
  color: string
  batteryHealth: number
  condition: string
  price: number
  images: string[]
  status: PhoneStatus
  description: string
  warranty: string
  accessoryKit: string
}

export interface FilterOptions {
  models: string[]
  storages: string[]
  priceRange: [number, number]
  batteryRange: [number, number]
  conditions: string[]
  colors: string[]
  warranties?: string[]
  accessoryKits?: string[]
}
