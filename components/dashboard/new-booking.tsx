"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import {
  CalendarIcon,
  Clock,
  MapPin,
  Zap,
  BookOpen,
  ShoppingCart,
  Utensils,
  Settings,
  Droplets,
  Sparkles,
  Hammer,
  Pill,
  Paintbrush,
} from "lucide-react"

export function NewBooking() {
  const [selectedService, setSelectedService] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState("")
  const [address, setAddress] = useState("")
  const [description, setDescription] = useState("")

  const services = [
    { id: "ac-repair", name: "AC Repairing", icon: Zap, price: "₹500-1500" },
    { id: "tutor", name: "Tutor", icon: BookOpen, price: "₹300-800/hr" },
    { id: "grocery", name: "Grocery Delivery", icon: ShoppingCart, price: "₹50-200" },
    { id: "catering", name: "Catering Service", icon: Utensils, price: "₹200-500/person" },
    { id: "electrician", name: "Electrician", icon: Zap, price: "₹400-1200" },
    { id: "mechanic", name: "Mechanics", icon: Settings, price: "₹600-2000" },
    { id: "plumber", name: "Plumber", icon: Droplets, price: "₹400-1500" },
    { id: "cleaner", name: "Cleaner", icon: Sparkles, price: "₹300-800" },
    { id: "carpenter", name: "Carpenter", icon: Hammer, price: "₹500-1800" },
    { id: "medicine", name: "Medicine Shop", icon: Pill, price: "₹20-500" },
    { id: "painter", name: "Painter", icon: Paintbrush, price: "₹800-3000" },
    { id: "dry-cleaning", name: "Dry-Cleaning", icon: Sparkles, price: "₹100-400" },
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle booking submission
    console.log({
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      address,
      description,
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Book New Service</h2>
        <p className="text-gray-600">Select a service and schedule your appointment</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Service Selection */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Select Service</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <Button
                    key={service.id}
                    variant={selectedService === service.id ? "default" : "outline"}
                    className="h-24 flex flex-col items-center justify-center space-y-2 p-4"
                    onClick={() => setSelectedService(service.id)}
                  >
                    <Icon className="h-6 w-6" />
                    <div className="text-center">
                      <div className="text-sm font-medium">{service.name}</div>
                      <div className="text-xs text-gray-500">{service.price}</div>
                    </div>
                  </Button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Booking Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Booking Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedService && (
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900">{services.find((s) => s.id === selectedService)?.name}</h4>
                <p className="text-sm text-blue-700">{services.find((s) => s.id === selectedService)?.price}</p>
              </div>
            )}
            {selectedDate && (
              <div className="flex items-center space-x-2 text-sm">
                <CalendarIcon className="w-4 h-4 text-gray-500" />
                <span>{format(selectedDate, "PPP")}</span>
              </div>
            )}
            {selectedTime && (
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="w-4 h-4 text-gray-500" />
                <span>{selectedTime}</span>
              </div>
            )}
            {address && (
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span className="truncate">{address}</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Booking Form */}
      {selectedService && (
        <Card>
          <CardHeader>
            <CardTitle>Booking Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Date Selection */}
                <div className="space-y-2">
                  <Label>Select Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Time Selection */}
                <div className="space-y-2">
                  <Label>Select Time</Label>
                  <Select value={selectedTime} onValueChange={setSelectedTime}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Address */}
              <div className="space-y-2">
                <Label htmlFor="address">Service Address</Label>
                <Input
                  id="address"
                  placeholder="Enter your complete address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Additional Details (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your requirements or any specific instructions..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="flex space-x-4">
                <Button type="submit" className="flex-1">
                  Book Service
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSelectedService("")
                    setSelectedDate(undefined)
                    setSelectedTime("")
                    setAddress("")
                    setDescription("")
                  }}
                >
                  Reset
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
