import { HtmlProps } from "next/dist/shared/lib/html-context";
import { HTMLProps, ReactNode } from "react";

interface Props extends HTMLProps<HTMLParagraphElement> {
  children: ReactNode
}

export const Description = ({ children, className, ...props }: Props) => <p className={`text-sm dark:text-neutral-500 ${className}`} {...props}>{children}</p>
