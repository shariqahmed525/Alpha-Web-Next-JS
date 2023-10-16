import Link from "next/link"
import { usePathname } from "next/navigation"
import { ReactNode } from "react"

interface SubItem {
  href: string
  text: string
  icon?: ReactNode
}

interface Props {
  href: string
  text: string
  icon: ReactNode
  active?: boolean
  activeSubItem?: string
  subItems?: SubItem[]
}

const NavItem = ({ href, text, icon, subItems }: Props) => {
  const path = usePathname()

  const active = path.endsWith(href)

  return <div>
    <Link href={href}>
      <div className={`p-2 flex items-center gap-2 transition-all rounded-md ${active ? 'dark:bg-white dark:text-black' : ''}`}>
        <div>
          {icon}
        </div>
        <div className={`h-4 w-[2px] rounded-md ${active ? 'dark:bg-black' : 'dark:bg-white'}`} />
        <div>
          {text}
        </div>
      </div>
    </Link>
    {subItems && subItems.length !== 0 &&
      <div className="overflow-hidden transition-all" style={{ maxHeight: active ? '8rem' : 0 }}>
        <div className="dark:bg-neutral-900 rounded-b-md py-2 px-4 w-full text-sm flex flex-col gap-2">
          {subItems.map((item) =>
            <Link href={item.href} key={item.text} className={`dark:text-neutral-300 flex items-center gap-2 w-full ${path === item.href ? 'dark:text-white' : ''}`}>
              {item.icon}
              {item.text}
            </Link>
          )}
        </div>
      </div>
    }
  </div>
}

export default NavItem
