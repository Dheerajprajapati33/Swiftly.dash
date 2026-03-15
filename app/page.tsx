"use client"

import { useState } from "react"
import { MainLandingPage } from "@/components/main-landing-page"
import { LoginPage } from "@/components/auth/login-page"
import { SignupPage } from "@/components/auth/signup-page"
import { SwiftlyDashboard } from "@/components/dashboard/swiftly-dashboard"
import { AdminDashboard } from "@/components/admin/admin-dashboard"

export default function Home() {
  const [currentPage, setCurrentPage] = useState("landing")
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
    if (userData.role === "admin") {
      setCurrentPage("admin-dashboard")
    } else {
      setCurrentPage("user-dashboard")
    }
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentPage("landing")
  }

  const renderPage = () => {
    switch (currentPage) {
      case "login":
        return <LoginPage onLogin={handleLogin} onBack={() => setCurrentPage("landing")} />
      case "signup":
        return <SignupPage onSignup={handleLogin} onBack={() => setCurrentPage("landing")} />
      case "user-dashboard":
        return <SwiftlyDashboard user={user} onLogout={handleLogout} />
      case "admin-dashboard":
        return <AdminDashboard user={user} onLogout={handleLogout} />
      default:
        return <MainLandingPage onLogin={() => setCurrentPage("login")} onSignup={() => setCurrentPage("signup")} />
    }
  }

  return renderPage()
}
