"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

type NavLinkProps = {
  href: string
  children: React.ReactNode
  home?: boolean
}

const NavLink = ({ home = false, href, children }: NavLinkProps) => {
  const pathname = usePathname()
  const isActive = pathname === href
  return(
    <Link href={href} className={`${home ? "text-xl font-bold": ""} hover:text-gray-300 ${isActive ? "underline font-semibold" : ""}`}>
      {children}
    </Link>
  )
}

export default NavLink