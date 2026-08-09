import Link from 'next/link'
import { getBlogs } from '../services/blogs'

const Blogs = async({ searchParams }: { searchParams: Promise<{ filter?: string }> }) => {
  const { filter } = await searchParams
  const allBlogs = await getBlogs()
  const blogs = filter 
    ? allBlogs.filter(blog => blog.title.toLowerCase().includes(filter.toLowerCase())).sort((a, b) => b.likes - a.likes)
    : allBlogs.sort((a, b) => b.likes - a.likes)

  return(
    <div>
      <h2>Blogs</h2>
        <form>
          <input type='search' name="filter" defaultValue={filter}/>
          <button type='submit'>Search</button> 
        </form>
      <ul>
        {blogs.map(blog => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title} by {blog.author}, likes: {blog.likes}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blogs