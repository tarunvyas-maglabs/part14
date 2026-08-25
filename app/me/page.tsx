import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { createToken } from "../actions/users"
import { updateReadingListStatus } from "../actions/readingLists"

const MePage = async () => {
  const session = await auth()
  console.log(session?.user)
  
  if (!session?.user) redirect("/login")

  const user = await db.query.users.findFirst({
    where: eq(users.username, session.user.email as string),
    with: {
      readingList: {
        with: {
          blog: true
        }
      }
    }
  })

  const blogsUnread = user?.readingList.filter(reading => !reading.read)
  const blogsRead = user?.readingList.filter(reading => reading.read)
  
  return(
    <div data-testid="user-profile" className="max-w-2xl mx-auto p-6">
      <div className="p-6 shadow-md flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold mb-4">My Profile</h2>
          <p data-testid="user-name"><strong className="text-blue-950">Name:</strong>{' '}{session?.user.name}</p>
          <p data-testid="user-username"><strong className="text-blue-950">Username:</strong>{' '}{session?.user.email}</p>
        </div>
        <div className="border-b-1 mt-4"/>
        <div data-testid="reading-list-section">
          <h2 className="text-xl font-bold mb-4">Reading List</h2>
          {blogsUnread && blogsUnread.length > 0 ? (
            <div data-testid="unread-section">
              <h2 className="text-xl font-bold mb-4">Unread ({blogsUnread?.length})</h2>
              {blogsUnread.map(r => (
                <div key={r.blogId} className="bg-yellow-100 p-4 flex justify-between items-center">
                  <p>{r.blog.title}</p>
                  <form action={updateReadingListStatus}>
                    <input type="hidden" name="id" value={r.id}/>
                    <button data-testid="mark-read-button" type="submit" className="p-2 bg-green-600 text-white rounded hover:bg-green-500">mark as read</button>
                  </form>
                </div>
              ))}
            </div>) : (
            <div data-testid="no-unread-blogs">
              <h2 className="text-xl font-bold mb-4">Unread (0)</h2>
            </div>
            )}
          {blogsRead && blogsRead.length > 0 && (
            <div className="mt-4">
              <h2 className="text-xl font-bold mb-4">Read ({blogsRead?.length})</h2>
              {blogsRead.map(r => (
                <div key={r.blogId} className="bg-green-100 p-4 text-blue-800 flex justify-between items-center">
                  <p>{r.blog.title}</p>
                </div>
              ))}
            </div>
          )}
          {blogsRead?.length === 0 && blogsUnread?.length === 0 && (
            <div data-testid="empty-reading-list" className="mt-4">
              <h2 className="text-xl font-bold mb-4">Empty List</h2>
            </div>
          )}
        </div>
        <div className="border-b-1 mt-4"/>
        <div data-testid="api-token-section" className="">
          <h2 className="text-xl font-bold mb-4">API Token</h2>
          {user?.token ? (
            <div data-testid="token-display" className="bg-gray-50 p-4 rounded flex flex-col gap-2">
                <p>Current Token:</p> 
                <div className="bg-gray-100 p-2 rounded">
                  <p data-testid="api-token">{user.token}</p>
                </div>
            </div>
          ): (
            <div data-testid="no-token-message">
              <p>No token</p> 
            </div>
          )}
          </div>
        <form action={createToken}>
          <input type="hidden" value={user?.id} name="id"/>
          <button type="submit" data-testid="generate-token-button" className="bg-blue-600 hover:bg-blue-500 rounded px-3 py-2 text-white">Generate Token</button>
        </form>
        </div>
    </div>
  )
}

export default MePage