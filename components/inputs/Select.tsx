import { ForwardedRef, HTMLProps, forwardRef } from "react"

const Select = ({ children, ...props }: HTMLProps<HTMLSelectElement>, ref: ForwardedRef<HTMLSelectElement>) =>
  <select ref={ref} className="p-2 border dark:border-neutral-700 w-full dark:bg-black rounded-md" {...props}>
    {children}
  </select>

export default forwardRef(Select)
