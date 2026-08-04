const blogs = [
  {id: 1, title: 'Neovim is the best', author: 'Primeagen', url: 'terminal.sh', likes: 10},
  {id: 2, title: 'Claude is great', author: 'Theo3', url: 't3.gg', likes: 0},
]

let nextId = 3

export const getBlogs = () => {
  return blogs
}

export const addBlog = (title: string, author: string, url: string) => {
  blogs.push({ id: nextId++, title, author, url, likes: 0 })
}