import { Link } from "react-router-dom";
import {
  Calendar,
  Plus,
  TrendingUp,
  Wallet,
  Clock,
  CheckCircle,
  XCircle,
  Star,
  Wrench, // default fallback icon
} from "lucide-react";
import { format } from "date-fns";
import Button from "../ui/Button";

const DashboardHome = ({ data }) => {
  if (!data) {
    return (
      <div className="animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-soft">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const { user, recentBookings = [], stats = {} } = data;

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "text-green-600 bg-green-100";
      case "pending":
        return "text-yellow-600 bg-yellow-100";
      case "confirmed":
        return "text-blue-600 bg-blue-100";
      case "cancelled":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return CheckCircle;
      case "pending":
        return Clock;
      case "cancelled":
        return XCircle;
      default:
        return Clock;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {user?.name || "User"}! 👋
        </h1>
        <p className="text-primary-100">
          Ready to book your next service? We're here to help with all your daily needs.
        </p>
        <div className="mt-4">
          <Link to="/dashboard/new-booking">
            <Button variant="secondary" className="bg-white text-primary-600 hover:bg-gray-100">
              <Plus className="h-4 w-4 mr-2" />
              Book New Service
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Calendar}
          label="Total Bookings"
          value={stats.totalBookings || 0}
          color="blue"
        />
        <StatCard
          icon={TrendingUp}
          label="Total Spent"
          value={`₹${stats.totalSpent || 0}`}
          color="green"
        />
        <StatCard
          icon={Star}
          label="Loyalty Points"
          value={stats.loyaltyPoints || 0}
          color="purple"
        />
        <StatCard
          icon={Wallet}
          label="Wallet Balance"
          value={`₹${stats.walletBalance || 0}`}
          color="orange"
        />
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-lg shadow-soft">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent Bookings</h2>
          <Link to="/dashboard/bookings">
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </Link>
        </div>

        <div className="p-6">
          {recentBookings.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
              <p className="text-gray-600 mb-4">Start by booking your first service</p>
              <Link to="/dashboard/new-booking">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Book Now
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentBookings.map((booking) => {
                const StatusIcon = getStatusIcon(booking.status);
                const Icon =
                  typeof booking.service === "object" && booking.service.icon
                    ? booking.service.icon
                    : Wrench; // Fallback icon

                return (
                  <div
                    key={booking._id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-primary-100 rounded-lg">
                        <Icon className="h-6 w-6 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {booking.service?.name || booking.service}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {format(new Date(booking.scheduledDate), "MMM dd, yyyy")} at{" "}
                          {booking.scheduledTime}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <span className="text-lg font-semibold text-gray-900">
                        ₹{booking.pricing?.totalAmount || 0}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                          booking.status
                        )}`}
                      >
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {booking.status?.charAt(0).toUpperCase() + booking.status?.slice(1)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Reusable card
const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white p-6 rounded-lg shadow-soft">
    <div className="flex items-center">
      <div className={`p-2 bg-${color}-100 rounded-lg`}>
        <Icon className={`h-6 w-6 text-${color}-600`} />
      </div>
      <div className="ml-4">
        <p className="text-sm font-medium text-gray-600">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  </div>
);

export default DashboardHome;
