import { HTMLAttributes, ReactNode } from "react"

interface BaseCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

const BaseCard = ({ children, ...props }: BaseCardProps) =>
  <div
    {...props}
    className={`bg-black rounded-md border dark:border-neutral-700 ${props.className}`}
  >
    {children}
  </div>

export default BaseCard
