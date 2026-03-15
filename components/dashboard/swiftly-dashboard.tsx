"use client"

import { useState } from "react"
import { Header } from "./header"
import { Sidebar } from "./sidebar"
import { DashboardContent } from "./dashboard-content"
import { BookingHistory } from "./booking-history"
import { NewBooking } from "./new-booking"
import { Analytics } from "./analytics"
import { Profile } from "./profile"

export function SwiftlyDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("dashboard")

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardContent user={user} />
      case "bookings":
        return <BookingHistory user={user} />
      case "new-booking":
        return <NewBooking user={user} />
      case "analytics":
        return <Analytics user={user} />
      case "profile":
        return <Profile user={user} />
      default:
        return <DashboardContent user={user} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6">{renderContent()}</main>
      </div>
    </div>
  )
}
