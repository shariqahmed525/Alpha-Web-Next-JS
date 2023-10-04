import { HTMLProps } from "react"
import { IoMdEyeOff, IoMdEye } from "react-icons/io"


const PasswordInput = (props: HTMLProps<HTMLInputElement>) => <form className="flex items-center group">
  <div className="relative w-full">
    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
      <IoMdEyeOff size={20} className="group-hover:hidden" />
      <IoMdEye size={20} className="group-hover:block hidden" />
    </div>
    <input type="input" className="group-hover:block font-mono hidden bg-neutral-50 border border-neutral-700 text-neutral-900 text-sm rounded-lg focus:ring-primary-500 text-right focus:border-primary-500 w-full pr-10 p-2 dark:bg-black dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500" {...props} />
    <input type="password" className="group-hover:hidden font-mono bg-neutral-50 border border-neutral-700 text-neutral-900 text-sm focus:ring-primary-500 text-right focus:border-primary-500 block w-full pr-10 p-2 dark:bg-neutral-800 rounded-md dark:border-neutral-700 dark:text-white " />
  </div>
</form>

export default PasswordInput
