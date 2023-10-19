import { ReactNode } from "react"

interface InputLabelProps {
  label: string
  children: ReactNode
  optional?: boolean
  error?: string
  reset?: () => void
}

const InputLabel = ({ label, optional, children, reset, error }: InputLabelProps) => <div className="w-full flex flex-col">
  <div className="flex justify-between items-end mb-2">
    <h5 className="dark:text-neutral-200 text-neutral-900 text-xl font-medium">
      {label}
      {optional && <span className="text-xs  dark:text-neutral-500 ml-1">optional</span>}
    </h5>
    <div className="text-blue-500 cursor-pointer text-xs transition-all" onClick={() => reset && reset()} style={{ opacity: reset ? '100%' : '0%' }}>reset</div>
  </div>
  <div className="grow">
    {children}
  </div>
</div>

export default InputLabel
