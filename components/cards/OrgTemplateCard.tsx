import Image from "next/image"
import { ReactNode } from "react"

export interface OrgCardProps {
  logo?: ReactNode
  name: string
  chapter?: string
  members?: number
}

const NoImageFallback = () => <div className="flex dark:bg-neutral-800 items-center justify-center w-full h-full font-bold text-4xl">
  <div>?</div>
</div>

const OrgCard = ({ logo, name, chapter, members }: OrgCardProps) =>
  <div
    className="flex p-4 w-full max-w-xs border-2 dark:border-neutral-800 dark:bg-neutral-900 rounded-2xl shadow-[inset_0_0_16px_rgba(255,255,255,0.6)]"
  >
    <div className="w-16 h-16 shrink-0 rounded-md mr-4 overflow-hidden flex">
      {logo}
    </div>
    <div className="grow flex flex-col justify-center">
      <div className="text-xl font-extrabold">{name || 'Your Org'}</div>
      {chapter && <div className="dark:text-neutral-500 text-xs">{chapter}</div>}
    </div>
  </div>

export default OrgCard
