interface ButtonProps {
  text: string
  icon?: React.ReactNode
  onClick?: () => void
}

const BasicButton = ({ text, icon, onClick }: ButtonProps) =>
  <button type="submit" onClick={onClick} className="w-full hover:dark:text-black border dark:border-white rounded-lg p-2 hover:dark:bg-white transition-all cursor-pointer flex items-center justify-center">
    {icon && <div className="transition-all mr-2 hover">{icon}</div>}
    <div className="transition-all">{text}</div>
  </button>

export default BasicButton
