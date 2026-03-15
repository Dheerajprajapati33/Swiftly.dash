import { NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import { verifyPassword, generateToken } from "@/lib/auth"

export async function POST(request) {
  try {
    const { mobile, password } = await request.json()

    // Validation
    if (!mobile || !password) {
      return NextResponse.json({ error: "Mobile and password are required" }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db("swiftly")
    const users = db.collection("users")

    // Find user by mobile
    const user = await users.findOne({ mobile })

    if (!user) {
      return NextResponse.json({ error: "Invalid mobile number or password" }, { status: 401 })
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password)

    if (!isValidPassword) {
      return NextResponse.json({ error: "Invalid mobile number or password" }, { status: 401 })
    }

    // Generate JWT token
    const token = generateToken(user._id, user.role)

    // Return user data (without password)
    const userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      role: user.role,
    }

    return NextResponse.json(
      {
        message: "Login successful",
        user: userData,
        token,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
