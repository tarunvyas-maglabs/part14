import { db } from "@/db"
import { NextResponse } from "next/server"
import { blogs, readingList, users } from "@/db/schema"

export const DELETE = async () => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    )
  }

  await db.batch([
    db.delete(readingList),
    db.delete(blogs),
    db.delete(users),
  ])

  return NextResponse.json({ success: true }, { status: 200 })
}

