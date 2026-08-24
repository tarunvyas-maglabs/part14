import { db } from "@/db"
import { readingList } from "@/db/schema"
import { eq } from "drizzle-orm"

export const addReading = async (userId: number, blogId: number) => {
  await db.insert(readingList).values({userId, blogId})
}

export const changeReadingStatus = async (id: number) => {
  const reading = await db.query.readingList.findFirst({
    where: eq(readingList.id, id)
  })
  if (reading) {
    await db.update(readingList).set({ read: !reading.read }).where(eq(readingList.id, id))
  }
}