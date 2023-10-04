import Link from "next/link"
import { ReactNode } from "react"

interface Props {
  href: string
  text: string
  icon?: ReactNode
  active?: boolean
}

const SidebarNavItem = ({ href, text, icon, active }: Props) => {
  return <Link href={href}>
    <div className="relative flex items-center justify-center p-2 pb-2.5">
      <div className={`transition-all text-sm font-light ${active ? '' : 'dark:text-neutral-500'}`}>
        {text}
      </div>
      <div className={`absolute bottom-0 dark:bg-white z-20 transition-all w-3/5 m-auto h-0.5 ${active ? 'opacity-100' : 'opacity-0'}`}></div>
    </div>
  </Link>

  // return <Link href={href}>
  //   <div
  //     className={`mb-2 py-1 px-2 w-full ${active ? 'dark:bg-white dark:text-black' : 'hover:dark:bg-neutral-600'} dark:bg-black rounded-md transition-all cursor-pointer flex items-center`}
  //   >
  //     {icon ? <div className="mr-2">{icon}</div> : null}
  //     <div className="font-bold">{text}</div>
  //   </div>
  // </Link>
}

export default SidebarNavItem
