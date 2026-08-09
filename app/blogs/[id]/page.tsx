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
    <div>
      <h2>{blog.title}</h2> 
      <h4>by {blog.author}</h4>
      <p>url: <a href={blog.url}>{blog.url}</a></p>
      <p>likes: {blog.likes}</p>
      <form action={like}>
        <input type="hidden" name="id" value={blog.id}/>
        <button type="submit">Like</button>
      </form>
    </div>
  )
}

export default BlogPage