"use client"

import { useState } from "react"
import {
  Wrench,
  Book,
  ShoppingCart,
  Utensils,
  Zap,
  Settings,
  Droplets,
  Sparkles,
  Hammer,
  Pill,
  Paintbrush,
  Shirt,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react"

const NewBooking = () => {
  const [selectedService, setSelectedService] = useState("")
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    address: "",
    description: "",
    urgency: "normal",
  })

  const services = [
    { id: "ac-repair", name: "AC Repairing", icon: Wrench, price: "₹500-800", color: "bg-blue-100 text-blue-600" },
    { id: "tutor", name: "Tutor", icon: Book, price: "₹300-500/hr", color: "bg-green-100 text-green-600" },
    {
      id: "grocery",
      name: "Grocery delivery",
      icon: ShoppingCart,
      price: "₹50-100",
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: "catering",
      name: "Catering Service",
      icon: Utensils,
      price: "₹200-500/person",
      color: "bg-orange-100 text-orange-600",
    },
    { id: "electrician", name: "Electrician", icon: Zap, price: "₹300-600", color: "bg-yellow-100 text-yellow-600" },
    { id: "mechanic", name: "Mechanics", icon: Settings, price: "₹400-800", color: "bg-red-100 text-red-600" },
    { id: "plumber", name: "Plumber", icon: Droplets, price: "₹300-700", color: "bg-cyan-100 text-cyan-600" },
    { id: "cleaner", name: "Cleaner", icon: Sparkles, price: "₹400-800", color: "bg-pink-100 text-pink-600" },
    { id: "carpenter", name: "Carpenter", icon: Hammer, price: "₹500-1000", color: "bg-indigo-100 text-indigo-600" },
    { id: "medicine", name: "Medicine Shop", icon: Pill, price: "Free delivery", color: "bg-teal-100 text-teal-600" },
    { id: "painter", name: "Painter", icon: Paintbrush, price: "₹300-600/sq ft", color: "bg-rose-100 text-rose-600" },
    {
      id: "dry-cleaning",
      name: "Dry-Cleaning",
      icon: Shirt,
      price: "₹100-300",
      color: "bg-violet-100 text-violet-600",
    },
  ]

  const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
  ]

  const handleInputChange = (field, value) => {
    setBookingData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!selectedService) return alert("Please select a service");

  try {
    const res = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user: "64fb5d8e1234567890abcdef", // replace with logged-in user ID
        service: selectedService,         // service id or name
        scheduledDate: bookingData.date,
        scheduledTime: bookingData.time,
        address: {
          street: bookingData.address,
          city: "Lucknow",
          state: "UP",
          zipCode: "226001",
        },
        status: "pending",
        priority: bookingData.urgency,
        pricing: {
          basePrice: 500,       // can adjust according to service
          additionalCharges: [],
          discount: 0,
          totalAmount: 500,     // basePrice + additionalCharges - discount
        },
        payment: {
          method: "cash",
          status: "pending",
        },
        notes: {
          customer: bookingData.description,
        },
      }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Error saving booking");

    alert("Booking saved successfully!");
    console.log("Saved booking:", data);
  } catch (err) {
    console.error(err);
    alert("Booking failed: " + err.message);
  }
};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Book New Service</h2>
        <p className="text-gray-600">Choose a service and schedule your appointment</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Service Selection */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Service</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedService(service.id)}
                  className={`flex flex-col items-center p-4 rounded-lg border-2 transition-all ${
                    selectedService === service.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className={`p-3 rounded-lg ${service.color} mb-2`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-gray-900 text-center mb-1">{service.name}</span>
                  <span className="text-xs text-gray-600">{service.price}</span>
                </button>
              )
            })}
          </div>
        </div>

        {selectedService && (
          <>
            {/* Date and Time Selection */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Date & Time</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-1" />
                    Preferred Time
                  </label>
                  <select
                    value={bookingData.time}
                    onChange={(e) => handleInputChange("time", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Address and Details */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Service Address
                  </label>
                  <textarea
                    value={bookingData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="Enter your complete address..."
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Description</label>
                  <textarea
                    value={bookingData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Describe the issue or service requirements..."
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level</label>
                  <select
                    value={bookingData.urgency}
                    onChange={(e) => handleInputChange("urgency", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="normal">Normal (24-48 hours)</option>
                    <option value="urgent">Urgent (Same day)</option>
                    <option value="emergency">Emergency (Within 2 hours)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Ready to book?</h4>
                  <p className="text-gray-600">You'll receive confirmation within 15 minutes</p>
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Book Service
                </button>
              </div>
            </div>
          </>
        )}
      </form>
    </div>
  )
}

export default NewBooking
