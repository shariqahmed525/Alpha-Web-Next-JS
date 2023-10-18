import { HTMLAttributes, ReactNode } from "react"

interface BaseCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

const BaseCard = ({ children, ...props }: BaseCardProps) =>
  <div
    {...props}
    className={`dark:bg-black bg-neutral-500 rounded-md border dark:border-neutral-700 ${props.className}`}
  >
    {children}
  </div>

export default BaseCard
