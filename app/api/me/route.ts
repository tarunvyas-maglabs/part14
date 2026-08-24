import { db } from "@/db";
import { blogs, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";


export const GET = async (req: NextRequest) => {
  const authorization = req.headers.get('authorization')
  if(!authorization || !authorization.toLowerCase().startsWith('bearer')) {
    return NextResponse.json({ error: 'token missing or invalid' }, { status: 401 })
  }
  const token = authorization.split(' ')[1]
  if(!token) {
    return NextResponse.json({ error: 'token missing or invalid' }, { status: 401 })
  }

  const user = await db.query.users.findFirst({
    where: eq(users.token, token),
    columns: { id: true, username: true, name: true },
    with: {
      blogs: {
        columns: { author: true, title: true, url: true }
      }
    }
  })
  if (!user) {
    return NextResponse.json({ error: 'token missing or invalid' }, { status: 401 })
  }

  const { blogs: createdBlogs, ...rest } = user
  return NextResponse.json({...rest, createdBlogs})
  
}