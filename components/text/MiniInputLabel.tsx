import { ReactNode } from "react"

interface MiniInputLabelProps {
  label: string
  children: ReactNode
  optional?: boolean
  error?: string
}

const MiniInputLabel = ({ label, optional, children }: MiniInputLabelProps) => <div className="w-full flex flex-col">
  <div className="flex justify-between items-end">
    <h5 className="text-sm font-medium">
      {label}
      {optional && <span className="text-xs dark:text-neutral-500 ml-1">optional</span>}
    </h5>
  </div>
  <div className="grow">
    {children}
  </div>
</div>

export default MiniInputLabel
