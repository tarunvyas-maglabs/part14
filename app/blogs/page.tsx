import Link from 'next/link'
import { getBlogs } from '../services/blogs'

const Blogs = async({ searchParams }: { searchParams: Promise<{ filter?: string }> }) => {
  const { filter } = await searchParams
  const allBlogs = await getBlogs()
  const blogs = filter 
    ? allBlogs.filter(blog => blog.title.toLowerCase().includes(filter.toLowerCase())).sort((a, b) => b.likes - a.likes)
    : allBlogs.sort((a, b) => b.likes - a.likes)

  return(
    <div className="max-w-2xl mx-auto p-6">
      <h2 className='text-2xl font-bold mb-4'>Blogs</h2>
      <form className='flex items-center mb-4 gap-4'>
        <input type='search' data-testid="filter-input" name="filter" defaultValue={filter} className='border rounded'/>
        <button type='submit' data-testid="search-button" className='bg-blue-600 py-1 px-4 text-white hover:bg-blue-500 text-sm rounded'>Search</button> 
      </form>
      <ul className="space-y-2" data-testid="blogs-list">
        {blogs.map(blog => (
          <li key={blog.id} className="border rounded p-3 hover:bg-gray-50">
            <Link href={`/blogs/${blog.id}`} className="text-blue-600 hover:underline">{blog.title} by {blog.author}, {blog.likes} likes</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blogs