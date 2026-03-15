"use client"

import { useState, useEffect } from "react"
import { Calendar, MapPin, Star } from "lucide-react"

const BookingHistory = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({})

  // Fetch all bookings
  const fetchBookings = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/bookings")
      const data = await res.json()
      setBookings(Array.isArray(data) ? data : data.bookings || [])
    } catch (err) {
      console.error(err)
      setBookings([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  // ✅ Delete Booking
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return
    try {
      const res = await fetch(`http://localhost:5001/api/bookings/${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        alert("Booking deleted successfully!")
        fetchBookings()
      } else {
        alert("Failed to delete booking.")
      }
    } catch (err) {
      console.error("Delete error:", err)
    }
  }

  // ✅ Mark as Completed
  const handleComplete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5001/api/bookings/${id}/complete`, {
        method: "PATCH",
      })
      if (res.ok) {
        alert("Booking marked as completed!")
        fetchBookings()
      } else {
        alert("Failed to update booking status.")
      }
    } catch (err) {
      console.error("Completion error:", err)
    }
  }

  // ✅ Start Editing
  const handleEdit = (booking) => {
    setEditingId(booking._id)
    setEditData({
      service: booking.service,
      scheduledDate: booking.scheduledDate,
      scheduledTime: booking.scheduledTime,
      address: booking.address,
    })
  }

  // ✅ Save Edited Booking
  const handleSave = async (id) => {
    try {
      const res = await fetch(`http://localhost:5001/api/bookings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      })
      if (res.ok) {
        alert("Booking updated successfully!")
        setEditingId(null)
        fetchBookings()
      } else {
        alert("Failed to update booking.")
      }
    } catch (err) {
      console.error("Edit error:", err)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
      case "confirmed":
      case "in_progress":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
      case "refunded":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) return <p>Loading bookings...</p>
  if (!bookings.length) return <p>No bookings found.</p>

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <div key={booking._id} className="p-4 border rounded-lg bg-white shadow">
          {editingId === booking._id ? (
            // ✏️ Edit Mode
            <div className="space-y-2">
              <input
                type="text"
                value={editData.service}
                onChange={(e) => setEditData({ ...editData, service: e.target.value })}
                placeholder="Service"
                className="border p-1 w-full"
              />
              <input
                type="date"
                value={editData.scheduledDate?.split("T")[0]}
                onChange={(e) => setEditData({ ...editData, scheduledDate: e.target.value })}
                className="border p-1 w-full"
              />
              <input
                type="time"
                value={editData.scheduledTime}
                onChange={(e) => setEditData({ ...editData, scheduledTime: e.target.value })}
                className="border p-1 w-full"
              />
              <div>
                <input
                  type="text"
                  value={editData.address.street}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      address: { ...editData.address, street: e.target.value },
                    })
                  }
                  placeholder="Street"
                  className="border p-1 w-full mb-1"
                />
                <input
                  type="text"
                  value={editData.address.city}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      address: { ...editData.address, city: e.target.value },
                    })
                  }
                  placeholder="City"
                  className="border p-1 w-full mb-1"
                />
                <input
                  type="text"
                  value={editData.address.state}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      address: { ...editData.address, state: e.target.value },
                    })
                  }
                  placeholder="State"
                  className="border p-1 w-full mb-1"
                />
                <input
                  type="text"
                  value={editData.address.zipCode}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      address: { ...editData.address, zipCode: e.target.value },
                    })
                  }
                  placeholder="Zip Code"
                  className="border p-1 w-full"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleSave(booking._id)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="bg-gray-400 text-white px-3 py-1 rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            // 📋 View Mode
            <>
              <h3 className="font-semibold text-lg">
                {booking.service?.name || booking.service}
              </h3>
              <p>
                <Calendar className="inline w-4 h-4 mr-1" />{" "}
                {new Date(booking.scheduledDate).toLocaleDateString()} at{" "}
                {booking.scheduledTime}
              </p>
              <p>
                <MapPin className="inline w-4 h-4 mr-1" />{" "}
                {booking.address
                  ? `${booking.address.street}, ${booking.address.city}, ${booking.address.state} - ${booking.address.zipCode}`
                  : "N/A"}
              </p>
              <span
                className={`px-2 py-1 rounded-full text-sm ${getStatusColor(
                  booking.status
                )}`}
              >
                {booking.status}
              </span>

              <div className="flex gap-2 mt-3">
                {booking.status !== "completed" && (
                  <button
                    onClick={() => handleComplete(booking._id)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Mark Completed
                  </button>
                )}
                <button
                  onClick={() => handleEdit(booking)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(booking._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  )
}

export default BookingHistory
