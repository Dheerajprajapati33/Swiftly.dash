export interface User {
  id: string
  name: string
  email: string
  phone: string
  address: string
  avatar?: string
  joinDate: string
  loyaltyPoints: number
  membershipLevel: "Bronze" | "Silver" | "Gold" | "Platinum"
}

export interface Service {
  id: string
  name: string
  category: string
  description: string
  priceRange: string
  icon: string
  rating: number
  providers: Provider[]
}

export interface Provider {
  id: string
  name: string
  rating: number
  reviews: number
  priceRange: string
  availability: string[]
  services: string[]
}

export interface Booking {
  id: string
  userId: string
  serviceId: string
  providerId: string
  date: string
  time: string
  status: "pending" | "confirmed" | "in-progress" | "completed" | "cancelled"
  price: number
  address: string
  description?: string
  rating?: number
  review?: string
  createdAt: string
  updatedAt: string
}

export interface Analytics {
  totalBookings: number
  totalSpent: number
  averageRating: number
  favoriteService: string
  monthlySpending: { month: string; amount: number }[]
  serviceUsage: { name: string; value: number; color: string }[]
  bookingTrends: { month: string; bookings: number }[]
}
