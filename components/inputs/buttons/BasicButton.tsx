import CircularLoader from "@/components/loaders/CircularLoader"

interface ButtonProps {
  text: string
  icon?: React.ReactNode
  onClick?: () => void
  disabled?: boolean,
  loading?: boolean
}

const BasicButton = ({ text, icon, loading, onClick }: ButtonProps) =>
  <button type="submit" onClick={onClick} className="w-full hover:bg-black dark:text-neutral-300 hover:dark:text-black font-bold rounded-lg p-2 bg-white/20 hover:dark:bg-white/40 transition-all cursor-pointer flex items-center justify-center">
    <>
      {loading ?
        <CircularLoader />
        :
        <>
          {icon && <div className="transition-all mr-2 hover">{icon}</div>}
          <div className="transition-all dark:text-neutral-200 text-neutral-100">{text}</div>
        </>
      }
    </>
  </button>

export default BasicButton
