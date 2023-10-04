import Navbar from "@/components/nav/Navbar";
import { ReactNode } from "react";


const AuthLayout = ({ children }: { children: ReactNode }) => {
  return <div className="flex flex-col h-screen">
    <Navbar />
    <div className="dark:bg-neutral-900 grow overflow-scroll">
      {children}
    </div>
  </div>
}

export default AuthLayout
