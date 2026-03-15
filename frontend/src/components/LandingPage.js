"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import {
  Search,
  Zap,
  Wind,
  BookOpen,
  ShoppingCart,
  Utensils,
  Settings,
  Wrench,
  Sparkles,
  Hammer,
  Pill,
  Palette,
  Shirt,
} from "lucide-react"
import { servicesAPI } from "../utils/api"
import Button from "./ui/Button"

const LandingPage = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  const serviceIcons = {
    "AC Repairing": Wind,
    Tutor: BookOpen,
    "Grocery delivery": ShoppingCart,
    "Catering Service": Utensils,
    Electrician: Zap,
    Mechanics: Settings,
    Plumber: Wrench,
    Cleaner: Sparkles,
    Carpenter: Hammer,
    "Medicine Shop": Pill,
    Painter: Palette,
    "Dry-Cleaning": Shirt,
  }

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await servicesAPI.getCategories()
        if (response.data.success) {
          setServices(response.data.data.categories)
        }
      } catch (error) {
        console.error("Failed to fetch services:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Navigate to services page with search query
      window.location.href = `/services?search=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Swiftly</span>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-3">
              <Link to="/login">
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Find local services at your fingertips</h1>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex gap-3">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search for a service"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <Button type="submit" size="lg" className="px-8">
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>
          </form>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading
            ? // Loading skeleton
              Array.from({ length: 12 }).map((_, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-soft animate-pulse">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                </div>
              ))
            : services.map((service) => {
                const IconComponent = serviceIcons[service.name] || Settings
                return (
                  <div
                    key={service.name}
                    className="bg-white p-6 rounded-lg shadow-soft hover:shadow-lg transition-shadow cursor-pointer group"
                    onClick={() => (window.location.href = `/services?category=${encodeURIComponent(service.name)}`)}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                        <IconComponent className="h-6 w-6 text-primary-600" />
                      </div>
                      <h3 className="font-medium text-gray-900">{service.name}</h3>
                    </div>
                  </div>
                )
              })}
        </div>

        {/* Features Section */}
        <div className="mt-20 bg-white rounded-2xl p-8 shadow-soft">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Swiftly?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Your one-stop platform for all daily services with instant booking, live tracking, and trusted providers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Instant Booking</h3>
              <p className="text-gray-600">Book services instantly with real-time availability</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Live Tracking</h3>
              <p className="text-gray-600">Track your service provider in real-time</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Trusted Providers</h3>
              <p className="text-gray-600">Verified and rated service providers</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Secure Payments</h3>
              <p className="text-gray-600">Multiple payment options with wallet integration</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-primary-600 p-2 rounded-lg">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">Swiftly</span>
              </div>
              <p className="text-gray-400">Your trusted partner for all local services and daily needs.</p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Home Services</li>
                <li>Delivery</li>
                <li>Professional Services</li>
                <li>Emergency Services</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Careers</li>
                <li>Contact</li>
                <li>Support</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Swiftly. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
