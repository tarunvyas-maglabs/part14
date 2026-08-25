"use client"

import { BlogFormState, createBlog } from "@/app/actions/blogs"
import { useNotification } from "@/app/components/NotificationProvider"
import { useRouter } from "next/navigation"
import { useActionState, useEffect } from "react"

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, {} as BlogFormState)
  const { showNotification } = useNotification()
  const router = useRouter()

  useEffect(() => {
    if (state.success) {
      showNotification("blog created")
      router.push("/blogs")
    }
  }, [state, showNotification, router])

  return (
    <div className="min-w-2xl p-6">
      <h2 className="font-bold text-2xl">New Blog</h2>
      <form action={formAction} className="flex flex-col items-start gap-2 mt-4">
        <div>
          <label className="flex items-center gap-2">
            Title
            <input id="title" type="text" name="title" className="border rounded" defaultValue={state.values?.title} required/>
          </label>
        </div>
        {state.errors?.title && <p style={{ color: 'red' }}>{state.errors.title}</p>}
        <div>
          <label className="flex items-center gap-2">
            Author
            <input id="author" type="text" name="author" className="border rounded" defaultValue={state.values?.author} required/>
          </label>
        </div>
        {state.errors?.author && <p style={{ color: 'red' }}>{state.errors.author}</p>}
        <div>
          <label className="flex items-center gap-2">
            URL
            <input id="url" type="text" name="url" className="border rounded" defaultValue={state.values?.url} required/>
          </label>
        </div>
        {state.errors?.url && <p style={{ color: 'red' }}>{state.errors.url}</p>}
        <button type="submit"  data-testid="create-blog-button" className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500">Create</button>
      </form>
    </div>
  )
}

export default NewBlog