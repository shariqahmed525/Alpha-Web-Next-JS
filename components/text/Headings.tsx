import { ReactNode } from "react"

interface HeaderProps {
  children: ReactNode
}

export const Heading = ({ children }: HeaderProps) => <h1 className="dark:text-white text-4xl font-bold">
  {children}
</h1>

export const SubHeading = ({ children }: HeaderProps) => <h2 className="text-xl font-bold">{children}</h2>

