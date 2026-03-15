"use client"

import { useState } from "react"
import Header from "./Header"
import Sidebar from "./Sidebar"
import DashboardContent from "./DashboardContent"
import BookingHistory from "./dashboard/BookingHistory"
import NewBooking from "./dashboard/NewBooking"
import Analytics from "./dashboard/Analytics"
import Profile from "./dashboard/Profile"

const SwiftlyDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard")

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardContent />
      case "bookings":
        return <BookingHistory />
      case "new-booking":
        return <NewBooking />
      case "analytics":
        return <Analytics />
      case "profile":
        return <Profile />
      default:
        return <DashboardContent />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6">{renderContent()}</main>
      </div>
    </div>
  )
}

export default SwiftlyDashboard
