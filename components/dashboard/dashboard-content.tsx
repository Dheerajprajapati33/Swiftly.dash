"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  Clock,
  Star,
  TrendingUp,
  Zap,
  Utensils,
  BookOpen,
  ShoppingCart,
  Hammer,
  Paintbrush,
  Pill,
  Sparkles,
  Droplets,
  Settings,
} from "lucide-react"

export function DashboardContent({ user }) {
  const stats = [
    { title: "Total Bookings", value: "24", change: "+12%", icon: Calendar },
    { title: "Active Services", value: "3", change: "+2", icon: Clock },
    { title: "Total Spent", value: "₹15,420", change: "+8%", icon: TrendingUp },
    { title: "Loyalty Points", value: "1,250", change: "+150", icon: Star },
  ]

  const recentBookings = [
    { service: "AC Repair", provider: "CoolTech Services", date: "Today, 2:00 PM", status: "confirmed", price: "₹800" },
    {
      service: "House Cleaning",
      provider: "SparkleClean",
      date: "Tomorrow, 10:00 AM",
      status: "pending",
      price: "₹600",
    },
    { service: "Plumbing", provider: "QuickFix Pro", date: "Dec 20, 3:00 PM", status: "completed", price: "₹1,200" },
  ]

  const services = [
    { name: "AC Repairing", icon: Zap, color: "bg-blue-100 text-blue-600" },
    { name: "Tutor", icon: BookOpen, color: "bg-green-100 text-green-600" },
    { name: "Grocery delivery", icon: ShoppingCart, color: "bg-orange-100 text-orange-600" },
    { name: "Catering Service", icon: Utensils, color: "bg-purple-100 text-purple-600" },
    { name: "Electrician", icon: Zap, color: "bg-yellow-100 text-yellow-600" },
    { name: "Mechanics", icon: Settings, color: "bg-gray-100 text-gray-600" },
    { name: "Plumber", icon: Droplets, color: "bg-blue-100 text-blue-600" },
    { name: "Cleaner", icon: Sparkles, color: "bg-pink-100 text-pink-600" },
    { name: "Carpenter", icon: Hammer, color: "bg-brown-100 text-brown-600" },
    { name: "Medicine Shop", icon: Pill, color: "bg-red-100 text-red-600" },
    { name: "Painter", icon: Paintbrush, color: "bg-indigo-100 text-indigo-600" },
    { name: "Dry-Cleaning", icon: Sparkles, color: "bg-teal-100 text-teal-600" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, {user?.name || "User"}!</h2>
        <p className="text-gray-600">Here's what's happening with your services today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-green-600">{stat.change}</p>
                  </div>
                  <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBookings.map((booking, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">{booking.service}</h4>
                    <p className="text-sm text-gray-600">{booking.provider}</p>
                    <p className="text-sm text-gray-500">{booking.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{booking.price}</p>
                    <Badge
                      variant={
                        booking.status === "completed"
                          ? "default"
                          : booking.status === "confirmed"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {booking.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Book Services</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              {services.slice(0, 9).map((service) => {
                const Icon = service.icon
                return (
                  <Button
                    key={service.name}
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent"
                  >
                    <div className={`p-2 rounded-lg ${service.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs text-center">{service.name}</span>
                  </Button>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
