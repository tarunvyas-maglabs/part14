"use server"

import { revalidatePath } from "next/cache"
import { addReading, changeReadingStatus } from "../services/readingLists"

export const addBlogToReadingList = async (formData: FormData) => {
  const blogId = formData.get('blogId')
  const userId = formData.get('userId')
  if(!userId || !blogId) {
    throw new Error('invalid or missing blog or user id')
  }
  await addReading(Number(userId), Number(blogId))
  revalidatePath('/me')
}

export const updateReadingListStatus = async (formData: FormData) => {
  const readingListId = formData.get('id')
  
  if (!readingListId) {
    throw new Error('invalid or missing readingListId')
  }

  await changeReadingStatus(Number(readingListId))
  revalidatePath('/me')
}