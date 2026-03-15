import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { TrendingUp, TrendingDown, DollarSign, Calendar } from "lucide-react"

const Analytics = () => {
  const monthlySpending = [
    { month: "Jan", amount: 1200 },
    { month: "Feb", amount: 800 },
    { month: "Mar", amount: 1500 },
    { month: "Apr", amount: 900 },
    { month: "May", amount: 1800 },
    { month: "Jun", amount: 1100 },
  ]

  const serviceUsage = [
    { name: "AC Repairing", value: 30, color: "#3B82F6" },
    { name: "Plumber", value: 25, color: "#10B981" },
    { name: "Cleaner", value: 20, color: "#F59E0B" },
    { name: "Electrician", value: 15, color: "#EF4444" },
    { name: "Others", value: 10, color: "#8B5CF6" },
  ]

  const weeklyBookings = [
    { day: "Mon", bookings: 2 },
    { day: "Tue", bookings: 1 },
    { day: "Wed", bookings: 3 },
    { day: "Thu", bookings: 0 },
    { day: "Fri", bookings: 2 },
    { day: "Sat", bookings: 4 },
    { day: "Sun", bookings: 1 },
  ]

  const stats = [
    {
      title: "Total Spent",
      value: "₹8,300",
      change: "+12%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Services Used",
      value: "24",
      change: "+8%",
      trend: "up",
      icon: Calendar,
      color: "text-blue-600",
    },
    {
      title: "Average Rating",
      value: "4.8",
      change: "+0.2",
      trend: "up",
      icon: TrendingUp,
      color: "text-yellow-600",
    },
    {
      title: "Money Saved",
      value: "₹2,400",
      change: "+15%",
      trend: "up",
      icon: TrendingDown,
      color: "text-purple-600",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
        <p className="text-gray-600">Your service usage insights</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown
          return (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-gray-100`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className={`flex items-center text-sm ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                  <TrendIcon className="w-4 h-4 mr-1" />
                  {stat.change}
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.title}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Spending Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Spending</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlySpending}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`₹${value}`, "Amount"]} />
              <Bar dataKey="amount" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Service Usage Pie Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Usage Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={serviceUsage}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {serviceUsage.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weekly Bookings Trend */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Booking Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyBookings}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip formatter={(value) => [value, "Bookings"]} />
            <Line
              type="monotone"
              dataKey="bookings"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ fill: "#3B82F6", strokeWidth: 2, r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Service Performance */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Performance</h3>
        <div className="space-y-4">
          {serviceUsage.map((service, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: service.color }}></div>
                <span className="font-medium text-gray-900">{service.name}</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${service.value}%`,
                      backgroundColor: service.color,
                    }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-12">{service.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Analytics
