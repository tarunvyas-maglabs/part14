import { like } from "@/app/actions/blogs"
import { getBlogById } from "@/app/services/blogs"
import { notFound } from "next/navigation"

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  return(
    <div className="max-w-2xl p-6">
      <h2 className="font-bold text-2xl">{blog.title}</h2> 
      <h4 className="font-medium text-xl">by {blog.author}</h4>
      <p>url: <a href={blog.url} className="text-blue-600 underline hover:text-blue-500">{blog.url}</a></p>
      <p>likes: {blog.likes}</p>
      <form action={like}>
        <input type="hidden" name="id" value={blog.id}/>
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500">Like</button>
      </form>
    </div>
  )
}

export default BlogPage