"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Bell,
  Calendar,
  Clock,
  Star,
  MapPin,
  Phone,
  Mail,
  Settings,
  LogOut,
  Zap,
  Wrench,
  BookOpen,
  ShoppingCart,
  Utensils,
  Hammer,
  Droplets,
  Sparkles,
  Pill,
  PaintBucket,
  Shirt,
  Plus,
  Filter,
  Search,
  TrendingUp,
  BarChart3,
  PieChart,
  Eye,
  Download,
} from "lucide-react"

const services = [
  { name: "AC Repairing", icon: Wrench, color: "text-blue-500" },
  { name: "Tutor", icon: BookOpen, color: "text-green-500" },
  { name: "Grocery delivery", icon: ShoppingCart, color: "text-purple-500" },
  { name: "Catering Service", icon: Utensils, color: "text-orange-500" },
  { name: "Electrician", icon: Zap, color: "text-yellow-500" },
  { name: "Mechanics", icon: Settings, color: "text-gray-500" },
  { name: "Plumber", icon: Droplets, color: "text-blue-600" },
  { name: "Cleaner", icon: Sparkles, color: "text-pink-500" },
  { name: "Carpenter", icon: Hammer, color: "text-amber-600" },
  { name: "Medicine Shop", icon: Pill, color: "text-red-500" },
  { name: "Painter", icon: PaintBucket, color: "text-indigo-500" },
  { name: "Dry-Cleaning", icon: Shirt, color: "text-teal-500" },
]

const allBookings = [
  {
    id: 1,
    service: "Electrician",
    provider: "Ahmed Khan",
    date: "2024-01-15",
    time: "10:00 AM",
    status: "Completed",
    rating: 5,
    amount: 1500,
    address: "House 123, Block A, Gulshan",
    description: "Fixed electrical wiring issues in kitchen",
  },
  {
    id: 2,
    service: "Plumber",
    provider: "Sara Ali",
    date: "2024-01-18",
    time: "2:00 PM",
    status: "In Progress",
    rating: null,
    amount: 2000,
    address: "Apartment 45, DHA Phase 2",
    description: "Bathroom pipe repair and maintenance",
  },
  {
    id: 3,
    service: "Cleaner",
    provider: "Fatima Sheikh",
    date: "2024-01-20",
    time: "9:00 AM",
    status: "Scheduled",
    rating: null,
    amount: 800,
    address: "House 123, Block A, Gulshan",
    description: "Deep cleaning of entire house",
  },
  {
    id: 6,
    service: "AC Repairing",
    provider: "Hassan Malik",
    date: "2024-01-10",
    time: "11:00 AM",
    status: "Completed",
    rating: 4,
    amount: 3000,
    address: "Office 201, Clifton",
    description: "AC maintenance and gas refill",
  },
  {
    id: 7,
    service: "Tutor",
    provider: "Ayesha Khan",
    date: "2024-01-08",
    time: "4:00 PM",
    status: "Completed",
    rating: 5,
    amount: 1200,
    address: "House 123, Block A, Gulshan",
    description: "Mathematics tutoring session",
  },
  {
    id: 8,
    service: "Grocery delivery",
    provider: "Quick Mart",
    date: "2024-01-05",
    time: "6:00 PM",
    status: "Completed",
    rating: 4,
    amount: 2500,
    address: "House 123, Block A, Gulshan",
    description: "Weekly grocery shopping delivery",
  },
]

const monthlyData = [
  { month: "Jan", bookings: 8, spent: 12400 },
  { month: "Feb", bookings: 12, spent: 18600 },
  { month: "Mar", bookings: 15, spent: 22100 },
  { month: "Apr", bookings: 10, spent: 15800 },
  { month: "May", bookings: 18, spent: 28900 },
  { month: "Jun", bookings: 24, spent: 35200 },
]

const serviceUsage = [
  { service: "Electrician", count: 8, percentage: 25 },
  { service: "Plumber", count: 6, percentage: 19 },
  { service: "Cleaner", count: 5, percentage: 16 },
  { service: "AC Repairing", count: 4, percentage: 13 },
  { service: "Tutor", count: 3, percentage: 9 },
  { service: "Others", count: 6, percentage: 18 },
]

const recentBookings = allBookings.filter(
  (booking) => booking.status === "Completed" || booking.status === "In Progress",
)

const upcomingBookings = allBookings.filter((booking) => booking.status === "Scheduled")

const getStatusColor = (status: string) => {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-800"
    case "In Progress":
      return "bg-blue-100 text-blue-800"
    case "Scheduled":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function UserDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [bookingFilter, setBookingFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [isNewBookingOpen, setIsNewBookingOpen] = useState(false)
  const [selectedService, setSelectedService] = useState("")

  const filteredBookings = allBookings.filter((booking) => {
    const matchesFilter = bookingFilter === "all" || booking.status.toLowerCase() === bookingFilter
    const matchesSearch =
      booking.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.provider.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <Zap className="h-8 w-8 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">Swiftly</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-5 w-5" />
              </Button>
              <Avatar>
                <AvatarImage src="/diverse-user-avatars.png" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <Button variant="ghost" size="sm">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, John!</h1>
            <p className="text-gray-600">Manage your services and bookings</p>
          </div>
          {/* New Booking Button */}
          <Dialog open={isNewBookingOpen} onOpenChange={setIsNewBookingOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                New Booking
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Book a New Service</DialogTitle>
                <DialogDescription>Select a service and provide details for your booking</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="service">Service Type</Label>
                  <Select value={selectedService} onValueChange={setSelectedService}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service.name} value={service.name}>
                          {service.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input type="date" id="date" />
                </div>
                <div>
                  <Label htmlFor="time">Preferred Time</Label>
                  <Input type="time" id="time" />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="Enter your address" />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe your requirements" />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Book Service</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{allBookings.length}</div>
              <p className="text-xs text-muted-foreground">+3 from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Services</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {allBookings.filter((b) => b.status === "In Progress" || b.status === "Scheduled").length}
              </div>
              <p className="text-xs text-muted-foreground">Currently in progress</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <span className="text-sm">₹</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ₹{allBookings.reduce((sum, booking) => sum + booking.amount, 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.8</div>
              <p className="text-xs text-muted-foreground">
                Based on {allBookings.filter((b) => b.rating).length} reviews
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabbed Interface */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bookings">All Bookings</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Quick Book Services */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Book Services</CardTitle>
                    <CardDescription>Book your favorite services instantly</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {services.slice(0, 8).map((service, index) => {
                        const Icon = service.icon
                        return (
                          <Button
                            key={index}
                            variant="outline"
                            className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-blue-50 bg-transparent"
                            onClick={() => {
                              setSelectedService(service.name)
                              setIsNewBookingOpen(true)
                            }}
                          >
                            <Icon className={`h-6 w-6 ${service.color}`} />
                            <span className="text-xs text-center">{service.name}</span>
                          </Button>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Bookings */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Bookings</CardTitle>
                    <CardDescription>Your latest service bookings</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentBookings.map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Wrench className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold">{booking.service}</h4>
                              <p className="text-sm text-gray-600">{booking.provider}</p>
                              <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <Calendar className="h-4 w-4" />
                                <span>{booking.date}</span>
                                <Clock className="h-4 w-4" />
                                <span>{booking.time}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                            <p className="text-sm font-semibold mt-1">₹{booking.amount}</p>
                            {booking.rating && (
                              <div className="flex items-center mt-1">
                                {[...Array(booking.rating)].map((_, i) => (
                                  <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Profile Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Profile</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src="/user-profile-illustration.png" />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">John Doe</h3>
                        <p className="text-sm text-gray-600">Premium Member</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span>john.doe@email.com</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span>+92 300 1234567</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span>Karachi, Pakistan</span>
                      </div>
                    </div>
                    <Button className="w-full bg-transparent" variant="outline">
                      Edit Profile
                    </Button>
                  </CardContent>
                </Card>

                {/* Upcoming Bookings */}
                <Card>
                  <CardHeader>
                    <CardTitle>Upcoming</CardTitle>
                    <CardDescription>Your scheduled services</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {upcomingBookings.map((booking) => (
                        <div key={booking.id} className="p-3 border rounded-lg">
                          <h4 className="font-semibold text-sm">{booking.service}</h4>
                          <p className="text-xs text-gray-600">{booking.provider}</p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="text-xs text-gray-500">
                              {booking.date} at {booking.time}
                            </div>
                            <span className="text-xs font-semibold">₹{booking.amount}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Loyalty Progress */}
                <Card>
                  <CardHeader>
                    <CardTitle>Loyalty Points</CardTitle>
                    <CardDescription>Earn rewards with every booking</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Current Points</span>
                        <span className="font-semibold">1,240</span>
                      </div>
                      <Progress value={62} className="h-2" />
                      <p className="text-xs text-gray-600">760 points to next reward</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Comprehensive Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>All Bookings</CardTitle>
                    <CardDescription>Complete history of your service bookings</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search bookings..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={bookingFilter} onValueChange={setBookingFilter}>
                    <SelectTrigger className="w-[180px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="in progress">In Progress</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  {filteredBookings.map((booking) => (
                    <div key={booking.id} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Wrench className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{booking.service}</h4>
                            <p className="text-sm text-gray-600">{booking.provider}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                          <p className="text-sm font-semibold mt-1">₹{booking.amount}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {booking.date} at {booking.time}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4" />
                          <span>{booking.address}</span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mt-2">{booking.description}</p>

                      {booking.rating && (
                        <div className="flex items-center mt-2">
                          <span className="text-sm text-gray-600 mr-2">Rating:</span>
                          {[...Array(booking.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      )}

                      <div className="flex justify-end mt-3">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab with Data Visualization */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Monthly Trends
                  </CardTitle>
                  <CardDescription>Your booking and spending patterns</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {monthlyData.map((data, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-sm font-semibold text-blue-600">
                            {data.month}
                          </div>
                          <div>
                            <p className="font-semibold">{data.bookings} bookings</p>
                            <p className="text-sm text-gray-600">₹{data.spent.toLocaleString()}</p>
                          </div>
                        </div>
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(data.bookings / 24) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChart className="h-5 w-5 mr-2" />
                    Service Usage
                  </CardTitle>
                  <CardDescription>Most frequently used services</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {serviceUsage.map((service, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-3 h-3 rounded-full bg-blue-600"
                            style={{
                              backgroundColor: `hsl(${index * 60}, 70%, 50%)`,
                            }}
                          ></div>
                          <span className="font-medium">{service.service}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">{service.count}</span>
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full"
                              style={{
                                width: `${service.percentage}%`,
                                backgroundColor: `hsl(${index * 60}, 70%, 50%)`,
                              }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold">{service.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Spending Analysis
                  </CardTitle>
                  <CardDescription>Detailed breakdown of your service expenses</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">
                        ₹{allBookings.reduce((sum, b) => sum + b.amount, 0).toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600">Total Spent</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">
                        ₹{Math.round(allBookings.reduce((sum, b) => sum + b.amount, 0) / allBookings.length)}
                      </p>
                      <p className="text-sm text-gray-600">Average per Booking</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">
                        ₹{Math.max(...allBookings.map((b) => b.amount))}
                      </p>
                      <p className="text-sm text-gray-600">Highest Booking</p>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <p className="text-2xl font-bold text-orange-600">
                        ₹{Math.min(...allBookings.map((b) => b.amount))}
                      </p>
                      <p className="text-sm text-gray-600">Lowest Booking</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" defaultValue="John" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" defaultValue="Doe" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="john.doe@email.com" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" defaultValue="+92 300 1234567" />
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Textarea id="address" defaultValue="House 123, Block A, Gulshan, Karachi" />
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700">Update Profile</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Settings className="h-4 w-4 mr-2" />
                    Preferences
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Bell className="h-4 w-4 mr-2" />
                    Notifications
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Star className="h-4 w-4 mr-2" />
                    Loyalty Program
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-red-600 hover:text-red-700 bg-transparent"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
