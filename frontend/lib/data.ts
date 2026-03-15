import type { Service, Booking, Analytics } from "@/frontend/types"

export const services: Service[] = [
  {
    id: "ac-repair",
    name: "AC Repairing",
    category: "Home Maintenance",
    description: "Professional AC repair and maintenance services",
    priceRange: "₹500-1500",
    icon: "zap",
    rating: 4.5,
    providers: [],
  },
  {
    id: "tutor",
    name: "Tutor",
    category: "Education",
    description: "Professional tutoring services for all subjects",
    priceRange: "₹300-800/hr",
    icon: "book-open",
    rating: 4.7,
    providers: [],
  },
  // Add more services as needed
]

export const mockBookings: Booking[] = [
  {
    id: "BK001",
    userId: "user1",
    serviceId: "ac-repair",
    providerId: "provider1",
    date: "2024-01-15",
    time: "2:00 PM",
    status: "completed",
    price: 800,
    address: "123 Main St, Mumbai",
    rating: 4.5,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-15",
  },
  // Add more mock bookings
]

export const mockAnalytics: Analytics = {
  totalBookings: 24,
  totalSpent: 18600,
  averageRating: 4.8,
  favoriteService: "AC Repair",
  monthlySpending: [
    { month: "Jan", amount: 2400 },
    { month: "Feb", amount: 1800 },
    { month: "Mar", amount: 3200 },
    { month: "Apr", amount: 2800 },
    { month: "May", amount: 3600 },
    { month: "Jun", amount: 4200 },
  ],
  serviceUsage: [
    { name: "AC Repair", value: 30, color: "#3B82F6" },
    { name: "Cleaning", value: 25, color: "#10B981" },
    { name: "Plumbing", value: 20, color: "#F59E0B" },
    { name: "Electrician", value: 15, color: "#EF4444" },
    { name: "Others", value: 10, color: "#8B5CF6" },
  ],
  bookingTrends: [
    { month: "Jan", bookings: 4 },
    { month: "Feb", bookings: 3 },
    { month: "Mar", bookings: 6 },
    { month: "Apr", bookings: 5 },
    { month: "May", bookings: 8 },
    { month: "Jun", bookings: 7 },
  ],
}
