import { createUser } from "@/app/services/users"
import bcrypt from "bcryptjs"
import { NextRequest, NextResponse } from "next/server"


export const POST = async (req: NextRequest) => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    )
  }

  const body = await req.json()
  const { username, name, password } = body

  if(!(username && name && password) || !(username.length >= 4 && name.length >= 4 && password.length >= 4)) {
    return NextResponse.json({error: 'Missing details'}, { status: 400 })
  }

  const passwordHash = await bcrypt.hash(password, 10)

  try {
    const [user] = await createUser(username, name, passwordHash)
    return NextResponse.json({ id: user.id, username: user.username, name: user.name },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json({error: 'Failed to create user'}, { status: 400 })
    
  }
}
