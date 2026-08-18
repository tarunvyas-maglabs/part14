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
    <div>
      <h2>New Blog</h2>
      <form action={formAction}>
        <div>
          <label>
            Title
            <input id="title" type="text" name="title" defaultValue={state.values?.title} required/>
          </label>
        </div>
        {state.errors?.title && <p style={{ color: 'red' }}>{state.errors.title}</p>}
        <div>
          <label>
            Author
            <input id="author" type="text" name="author" defaultValue={state.values?.author} required/>
          </label>
        </div>
        {state.errors?.author && <p style={{ color: 'red' }}>{state.errors.author}</p>}
        <div>
          <label>
            Url
            <input id="url" type="text" name="url" defaultValue={state.values?.url} required/>
          </label>
        </div>
        {state.errors?.url && <p style={{ color: 'red' }}>{state.errors.url}</p>}
        <button type="submit">Create</button>
      </form>
    </div>
  )
}

export default NewBlog