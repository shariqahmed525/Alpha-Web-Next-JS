import { ReactNode } from "react";

interface TableComponentProps {
  children: ReactNode
}

export const TableContainer = ({ children }: TableComponentProps) =>
  <div className="border dark:border-neutral-700 rounded-md dark:bg-black">
    {children}
  </div>

export const TableHeaderContainer = ({ children }: TableComponentProps) =>
  <div className="flex items-center justify-between space-x-4 p-4">
    {children}
  </div>

export const Table = ({ children }: TableComponentProps) =>
  <table className="w-full text-sm dark:text-neutral-500">
    {children}
  </table>

export const TableHead = ({ children }: TableComponentProps) =>
  <thead>
    <tr className="dark:bg-neutral-900 dark:text-white border-y last:border-none dark:border-neutral-700 text-left">
      {children}
    </tr>
  </thead>

export const TableRow = ({ children }: TableComponentProps) =>
  <tr className="border-b border-neutral-700 last:border-none">
    {children}
  </tr>

export const TableBody = ({ children }: TableComponentProps) => <tbody>{children}</tbody>
