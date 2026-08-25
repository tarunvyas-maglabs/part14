"use client"

import { useNotification } from "./NotificationProvider"

const Notification = () => {
  const { message, type } = useNotification()

  if (!message) return null

  return(
    <div data-testid="notification" className={`px-4 py-4 mb-10 rounded-md ${type === "success" ? "bg-[#16a34a]" : "bg-[#dc2626]" }`} >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="text-white">{message}</h1>
      </div>
    </div>
  )
}

export default Notification