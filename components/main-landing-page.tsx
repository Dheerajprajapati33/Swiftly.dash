"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Zap,
  Search,
  Wrench,
  BookOpen,
  ShoppingCart,
  UtensilsCrossed,
  Bolt,
  Settings,
  Pipette as Pipe,
  Sparkles,
  Hammer,
  Pill,
  Paintbrush,
  Shirt,
} from "lucide-react"

const services = [
  { name: "AC Repairing", icon: Wrench, color: "text-blue-500" },
  { name: "Tutor", icon: BookOpen, color: "text-blue-500" },
  { name: "Grocery delivery", icon: ShoppingCart, color: "text-blue-500" },
  { name: "Catering Service", icon: UtensilsCrossed, color: "text-blue-500" },
  { name: "Electrician", icon: Bolt, color: "text-blue-500" },
  { name: "Mechanics", icon: Settings, color: "text-blue-500" },
  { name: "Plumber", icon: Pipe, color: "text-blue-500" },
  { name: "Cleaner", icon: Sparkles, color: "text-blue-500" },
  { name: "Carpenter", icon: Hammer, color: "text-blue-500" },
  { name: "Medicine Shop", icon: Pill, color: "text-blue-500" },
  { name: "Painter", icon: Paintbrush, color: "text-blue-500" },
  { name: "Dry-Cleaning", icon: Shirt, color: "text-blue-500" },
]

export function MainLandingPage({ onLogin, onSignup }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="bg-yellow-400 p-2 rounded-lg">
                <Zap className="h-6 w-6 text-black" />
              </div>
              <span className="text-xl font-bold text-gray-900">Swiftly</span>
            </div>

            {/* Auth Buttons */}
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={onLogin}
                className="px-6 py-2 border-blue-500 text-blue-500 hover:bg-blue-50 bg-transparent"
              >
                Login
              </Button>
              <Button onClick={onSignup} className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white">
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <div className="flex w-full max-w-md">
              <Input
                type="text"
                placeholder="Search for a service"
                className="rounded-r-none border-r-0 focus:ring-blue-500 focus:border-blue-500"
              />
              <Button className="rounded-l-none bg-blue-500 hover:bg-blue-600 px-8">Search</Button>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-8">Find local services at your fingertips</h1>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100"
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="p-3 bg-blue-50 rounded-full">
                    <IconComponent className={`h-8 w-8 ${service.color}`} />
                  </div>
                  <span className="font-medium text-gray-900 text-sm">{service.name}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Features Section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Choose Swiftly?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-lg mb-2">One-Stop Platform</h3>
              <p className="text-gray-600">All daily services in one place - repair, delivery, groceries, and more.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-green-500" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Instant Booking</h3>
              <p className="text-gray-600">Quick booking with live status tracking and real-time updates.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-6 w-6 text-purple-500" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Trusted Quality</h3>
              <p className="text-gray-600">Verified providers with ratings and reviews for quality assurance.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
