import Link from "next/link"
import { ReactNode } from "react"

interface Props {
  href: string
  text: string
  icon: ReactNode
  active?: boolean
}

const SettingsNavItem = ({ href, text, active, icon }: Props) =>
  <Link href={href}>
    <div className={`px-4 py-2 flex items-center gap-2 transition-all rounded-md ${active ? 'dark:bg-white dark:text-black' : ''}`}>
      <div>
        {icon}
      </div>
      <div className={`h-4 w-[2px] rounded-md ${active ? 'dark:bg-black' : 'dark:bg-white'}`} />
      <div>
        {text}
      </div>
    </div>
  </Link>

export default SettingsNavItem
