"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { addBlog, likeBlog } from "../services/blogs"
import { auth } from "@/auth"

export type BlogFormState = {
  errors?: {
    title?: string
    author?: string
    url?: string
  }
  values?: {
    title: string
    author: string
    url: string
  },
  success?: boolean
}

export const createBlog = async (
  prevState: BlogFormState, 
  formData: FormData
) => {
  const session = await auth()
  if (!session) {
    redirect('/login')
  }

  const title = formData.get('title') as string
  const author = formData.get('author') as string
  const url = formData.get('url') as string
  
  const errors: BlogFormState['errors'] = {}

  if (!title || title.length < 5) {
    errors.title = 'title must be 5 at least characters long'
  }
  if (!author || author.length < 5) {
    errors.author = 'author must be 5 at least characters long'
  }
  if (!url || url.length < 5) {
    errors.url = 'url must be 5 at least characters long'
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: { title, author, url }, success: false }
  }

  await addBlog(title, author, url)

  revalidatePath('/blogs')
  return { success: true }
}

export const like = async (formData: FormData) => {
  const id = formData.get('id')
  await likeBlog(Number(id))
  revalidatePath(`/blogs/${id}`)
  revalidatePath('/blogs')
}