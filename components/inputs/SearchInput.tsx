'use client';

import { HTMLProps } from "react";
import { MdSearch } from "react-icons/md";

const SearchInput = ({ id, ...props }: HTMLProps<HTMLInputElement>) => <form className="flex items-center">
  <label htmlFor={id} className="sr-only">Search</label>
  <div className="relative w-full">
    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
      <MdSearch size={20} />
    </div>
    <input type="text" id={id} className="bg-neutral-50 border border-neutral-700 text-neutral-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 p-2 dark:bg-black dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500" placeholder="Search" {...props} />
  </div>
</form>

export default SearchInput
