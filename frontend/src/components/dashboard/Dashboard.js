"use client"

import { useState, useEffect } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"
import { userAPI } from "../../utils/api"
import DashboardLayout from "./DashboardLayout"
import DashboardHome from "./DashboardHome"
import BookingHistory from "./BookingHistory"
import NewBooking from "./NewBooking"
import Profile from "./Profile"
import Analytics from "./Analytics"
import LoadingSpinner from "../ui/LoadingSpinner"

const Dashboard = () => {
  const { user } = useAuth()
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await userAPI.getDashboard()
        if (response.data.success) {
          setDashboardData(response.data.data)
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      fetchDashboardData()
    }
  }, [user])

  if (loading) {
    return <LoadingSpinner size="xl" className="min-h-screen" />
  }

  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<DashboardHome data={dashboardData} />} />
        <Route path="/bookings" element={<BookingHistory />} />
        <Route path="/new-booking" element={<NewBooking />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </DashboardLayout>
  )
}

export default Dashboard
