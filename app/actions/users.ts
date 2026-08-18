"use server"

import { db } from "@/db"
import { users } from "@/db/schema"
import bcrypt from "bcryptjs"
import { eq } from "drizzle-orm"
import { redirect } from "next/navigation"

export type RegisterUserFormState = {
  errors?: {
    username?: string
    name?: string
    password?: string
    confirmPassword?: string
  }
  values?: {
    username: string
    name: string
    password: string
    confirmPassword: string
  }
}

export const registerUser = async (prevState: RegisterUserFormState, formData: FormData) => {
  const username = (formData.get('username') as string)?.trim()
  const name = (formData.get('name') as string)?.trim()
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirm-password') as string

  const errors: RegisterUserFormState['errors'] = {}
  
  if (!username || username.length < 4) {
    errors.username = 'Username must be at least 4 characters'
  }
  const user = await db.query.users.findFirst({
    where: eq(users.username, username)
  })

  if (user) {
    errors.username += `user with ${username} already exists`
  }

  if (!name || name.length < 4) {
    errors.name = 'Name must be at least 4 characters'
  }

  if (!password || password.length < 4) {
    errors.password = 'Password must be at least 4 characters'
  }

  if(!confirmPassword || confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match'
  }

  if(Object.keys(errors).length > 0) {
    return { errors, values: { username, name, password, confirmPassword } }
  }

  const passwordHash = await bcrypt.hash(password, 10)

  await db.insert(users).values({ username, name, passwordHash })
  
  redirect("/login")
}