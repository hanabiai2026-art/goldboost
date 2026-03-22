export interface Game {
  id: string
  name: string
  slug: string
  description: string
  descriptionJa?: string
  image: string
  color: string
  serviceCount: number
}

export interface ServiceOption {
  label: string
  labelJa?: string
  values: string[]
  valuesJa?: string[]
}

export interface Service {
  id: string
  gameId: string
  gameSlug: string
  gameName: string
  gameNameJa?: string
  name: string
  nameJa?: string
  slug: string
  description: string
  descriptionJa?: string
  longDescription: string
  longDescriptionJa?: string
  basePrice: number
  image: string
  rating: number
  reviewCount: number
  popular?: boolean
  sale?: boolean
  salePercent?: number
  options?: ServiceOption[]
  features: string[]
  featuresJa?: string[]
  deliveryTime: string
  deliveryTimeJa?: string
}

export interface CartItem {
  id: string
  serviceId: string
  serviceName: string
  gameName: string
  gameSlug: string
  price: number
  quantity: number
  config: Record<string, string>
  image: string
}

export interface User {
  id: string
  name: string
  email: string
  discord?: string
}

export interface Order {
  id: string
  status: 'pending' | 'paid' | 'in_progress' | 'completed' | 'cancelled'
  total: number
  createdAt: string
  items: CartItem[]
}

export interface Review {
  id: string
  author: string
  rating: number
  comment: string
  date: string
  game: string
}
