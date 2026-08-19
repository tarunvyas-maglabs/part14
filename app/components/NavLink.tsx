import Link from "next/link"

type NavLinkProps = {
  href: string
  children: React.ReactNode
}

const NavLink = ({ href, children }: NavLinkProps) => {
  return(
    <Link href={href} className="hover:text-gray-300">
      {children}
    </Link>
  )
}

export default NavLink