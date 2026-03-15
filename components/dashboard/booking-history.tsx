"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Star, Calendar, MapPin } from "lucide-react"

export function BookingHistory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const bookings = [
    {
      id: "BK001",
      service: "AC Repair",
      provider: "CoolTech Services",
      date: "2024-01-15",
      time: "2:00 PM",
      status: "completed",
      price: "₹800",
      rating: 4.5,
      address: "123 Main St, Mumbai",
    },
    {
      id: "BK002",
      service: "House Cleaning",
      provider: "SparkleClean",
      date: "2024-01-18",
      time: "10:00 AM",
      status: "confirmed",
      price: "₹600",
      rating: null,
      address: "456 Park Ave, Mumbai",
    },
    {
      id: "BK003",
      service: "Plumbing",
      provider: "QuickFix Pro",
      date: "2024-01-10",
      time: "3:00 PM",
      status: "completed",
      price: "₹1,200",
      rating: 5.0,
      address: "789 Oak St, Mumbai",
    },
    {
      id: "BK004",
      service: "Electrician",
      provider: "PowerPro Services",
      date: "2024-01-05",
      time: "11:00 AM",
      status: "completed",
      price: "₹950",
      rating: 4.2,
      address: "321 Pine St, Mumbai",
    },
    {
      id: "BK005",
      service: "Grocery Delivery",
      provider: "FreshMart",
      date: "2024-01-20",
      time: "6:00 PM",
      status: "cancelled",
      price: "₹450",
      rating: null,
      address: "654 Elm St, Mumbai",
    },
  ]

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.provider.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking History</h2>
        <p className="text-gray-600">View and manage all your service bookings</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search bookings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.map((booking) => (
          <Card key={booking.id}>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{booking.service}</h3>
                    <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                  </div>
                  <p className="text-gray-600 mb-1">{booking.provider}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {booking.date} at {booking.time}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{booking.address}</span>
                    </div>
                  </div>
                  {booking.rating && (
                    <div className="flex items-center space-x-1 mt-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">{booking.rating}/5</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className="text-xl font-bold text-gray-900">{booking.price}</span>
                  <div className="flex space-x-2">
                    {booking.status === "completed" && !booking.rating && (
                      <Button size="sm" variant="outline">
                        Rate Service
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    {booking.status === "confirmed" && (
                      <Button size="sm" variant="outline">
                        Reschedule
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBookings.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500">No bookings found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
