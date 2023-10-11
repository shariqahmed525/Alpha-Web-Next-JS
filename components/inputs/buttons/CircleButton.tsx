interface ButtonProps {
  text: string
  danger?: boolean
  icon?: React.ReactNode
  onClick?: () => void
}

const CircleButton = ({ text, danger, icon, onClick }: ButtonProps) =>
  <button type="submit" onClick={onClick} className={`w-full border dark:border-neutral-700 dark:hover:bg-neutral-700 font-bold rounded-full px-4 py-2 transition-all cursor-pointer flex items-center justify-center ${danger ? 'text-red-500' : 'dark:text-neutral-300 hover:dark:text-black hover:dark:bg-white '}`}>
    {icon && <div className="transition-all mr-2 hover">{icon}</div>}
    <div className="transition-all">{text}</div>
  </button>

export default CircleButton
