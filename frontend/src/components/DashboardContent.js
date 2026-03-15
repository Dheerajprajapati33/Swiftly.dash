import {
  Calendar,
  Clock,
  Star,
  TrendingUp,
  Wrench,
  Book,
  ShoppingCart,
  Utensils,
  Zap,
  Settings,
  Droplets,
  Sparkles,
} from "lucide-react"

const DashboardContent = () => {
  const services = [
    { name: "AC Repairing", icon: Wrench, color: "bg-blue-100 text-blue-600" },
    { name: "Tutor", icon: Book, color: "bg-green-100 text-green-600" },
    { name: "Grocery delivery", icon: ShoppingCart, color: "bg-purple-100 text-purple-600" },
    { name: "Catering Service", icon: Utensils, color: "bg-orange-100 text-orange-600" },
    { name: "Electrician", icon: Zap, color: "bg-yellow-100 text-yellow-600" },
    { name: "Mechanics", icon: Settings, color: "bg-red-100 text-red-600" },
    { name: "Plumber", icon: Droplets, color: "bg-cyan-100 text-cyan-600" },
    { name: "Cleaner", icon: Sparkles, color: "bg-pink-100 text-pink-600" },
  ]

  const recentBookings = [
    { id: 1, service: "AC Repairing", provider: "Tech Solutions", date: "2024-01-15", status: "Completed", rating: 5 },
    { id: 2, service: "Plumber", provider: "Quick Fix", date: "2024-01-12", status: "Completed", rating: 4 },
    { id: 3, service: "Cleaner", provider: "Clean Pro", date: "2024-01-18", status: "Upcoming", rating: null },
  ]

  const stats = [
    { label: "Total Bookings", value: "24", icon: Calendar, color: "bg-blue-500" },
    { label: "Completed", value: "18", icon: Clock, color: "bg-green-500" },
    { label: "Average Rating", value: "4.8", icon: Star, color: "bg-yellow-500" },
    { label: "Money Saved", value: "₹2,400", icon: TrendingUp, color: "bg-purple-500" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-600">Welcome back, John!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Services */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Book Services</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <button
                key={index}
                className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className={`p-3 rounded-lg ${service.color} mb-2`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-medium text-gray-700 text-center">{service.name}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Bookings</h3>
          <button className="text-blue-600 hover:text-blue-700 font-medium">View All</button>
        </div>
        <div className="space-y-4">
          {recentBookings.map((booking) => (
            <div key={booking.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-600">{booking.service.charAt(0)}</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{booking.service}</h4>
                  <p className="text-sm text-gray-600">{booking.provider}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{booking.date}</p>
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      booking.status === "Completed" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {booking.status}
                  </span>
                  {booking.rating && (
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{booking.rating}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DashboardContent
