import { MdOutlineCancel } from "react-icons/md"

interface ButtonProps {
  text: string
  onClick?: () => void
  icon?: React.ReactNode
}

const DangerButton = ({ text, icon, onClick }: ButtonProps) =>
  <button type="submit" onClick={onClick} className="w-full hover:dark:text-white text-red-500 group border border-red-500 rounded-lg p-2 hover:bg-red-500 transition-all cursor-pointer flex items-center justify-center">
    {icon && <div className="mr-2">{icon}</div>}
    <div className="transition-all">{text}</div>
  </button>

export default DangerButton

