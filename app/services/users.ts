
import { db } from "@/db";
import { eq } from "drizzle-orm";
import { users } from "@/db/schema";

export const getUsers = async () => {
  return db.query.users.findMany()
}

export const getUserByUsername = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
    with: { blogs: true, readingList: true }
  })
}

export const updateToken = async (id: number, token: string) => {
  await db.update(users).set({ token }).where(eq(users.id, id))
}

export const createUser = async (username: string, name: string, passwordHash: string) => {
  return db.insert(users).values({ username, name, passwordHash }).returning()
}