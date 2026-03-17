export interface User {
  id: string
  name: string
  email: string
  passwordHash: string
  createdAt: string
}

export interface Destination {
  id: string
  name: string
  country: string
  continent: string
  category: string
  description: string
  images: string[]
  highlights: string[]
  bestTime: string
  rating: number
}

export interface TourPackage {
  id: string
  title: string
  destinationId: string
  price: number
  duration: number
  difficulty: 'Easy' | 'Moderate' | 'Hard'
  includes: string[]
  excludes: string[]
  images: string[]
  itinerary: { day: number; title: string; description: string }[]
}

export interface Review {
  id: string
  userId: string
  userName: string
  destinationId: string
  rating: number
  comment: string
  createdAt: string
}

export interface Booking {
  id: string
  userId: string
  packageId: string
  date: string
  travelers: number
  contact: string
  status: 'pending' | 'confirmed' | 'cancelled'
  createdAt: string
}

export interface ItineraryActivity {
  destinationId?: string
  time: string
  notes: string
}

export interface ItineraryDay {
  day: number
  activities: ItineraryActivity[]
}

export interface Itinerary {
  id: string
  userId: string
  name: string
  days: ItineraryDay[]
  createdAt: string
}
