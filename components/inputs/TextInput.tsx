import { ForwardedRef, HTMLProps, forwardRef } from "react";

const TextInput = ({ className, ...props }: HTMLProps<HTMLInputElement>, ref: ForwardedRef<HTMLInputElement>) =>
  <input
    className={'dark:bg-black border dark:border-neutral-700 rounded-md p-2 text-sm w-full h-full dark:placeholder-neutral-500 ' + (className || '')}
    ref={ref}
    {...props}
  />

export default forwardRef(TextInput)
