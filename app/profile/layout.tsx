import { ReactNode } from "react"
import UserNavbar from "./_components/UserNavbar"

const UserLayout = ({ children }: { children: ReactNode }) => {
  return <div className="flex w-full h-full">
    <UserNavbar />
    {children}
  </div>
}

export default UserLayout
