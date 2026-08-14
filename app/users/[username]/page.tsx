import { notFound } from "next/navigation"
import { getUserByUsername } from "@/app/services/users"
import Link from "next/link"

const UserPage = async ({ params }: { params: Promise<{ username: string }> }) => {
  const { username } = await params
  const user = await getUserByUsername(username)

  if (!user) {
    notFound()
  }

  return(
    <div>
      <h2>{user.name}</h2>
      <h3>Blogs</h3>
      <ul>
        {user.blogs.map(blog => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title} by {blog.author}, likes: {blog.likes}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UserPage