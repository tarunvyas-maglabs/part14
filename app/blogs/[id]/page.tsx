import { like } from "@/app/actions/blogs"
import { addBlogToReadingList } from "@/app/actions/readingLists"
import { getBlogById } from "@/app/services/blogs"
import { getUserByUsername } from "@/app/services/users"
import { auth } from "@/auth"
import { notFound } from "next/navigation"

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))
  const session = await auth()
  const user = await getUserByUsername(session?.user?.email as string)

  if (!blog) {
    notFound()
  }

  return(
    <div data-testid="blog-detail" className="max-w-2xl mx-auto p-6">
      <div className="max-w-2xl p-6 flex flex-col gap-2 shadow">
        <h2 data-testid="blog-title" className="font-bold text-2xl">{blog.title}</h2> 
        <h4 data-testid="blog-author" className="font-medium text-m">By {blog.author}</h4>
        <div className="flex gap-4 items-center">
          <p>likes: {blog.likes}</p>
          <form action={like}>
            <input type="hidden" name="id" value={blog.id}/>
            <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500">like</button>
          </form>
          {session && user?.id && user?.id !== blog.userId && !user.readingList.map(r => r.blogId).includes(blog.id) && (
            <form action={addBlogToReadingList}>
              <input type="hidden" name="blogId" value={blog.id}/>
              <input type="hidden" name="userId" value={user.id}/>
              <button type="submit" data-testid="add-to-reading-list-button" className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-500">add to reading list</button>
            </form>
            )}
        </div>
        <a href={blog.url} className="text-blue-600 underline hover:text-blue-500">{blog.url}</a>
      </div>
    </div>
  )
}

export default BlogPage