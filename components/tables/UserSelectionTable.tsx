'use client'

import swr from 'swr'
import SearchInput from "../inputs/SearchInput"
import { useParams } from "next/navigation"
import { fetcher } from "@/lib/swrMethods"
import { UserOrgAndUserType } from "@/lib/controllers/userOrg"
import { useState } from 'react'

interface Props {
  selectedUsers: string[]
  setSelectedUsers: (users: string[]) => void
}

// toodo -break into its own component
const UserSelectionTable = ({ selectedUsers, setSelectedUsers }: Props) => {
  const params = useParams()

  // users
  const { data: users } = swr<UserOrgAndUserType[]>(`/api/org/${params.orgID}/users`, fetcher)

  const [search, setSearch] = useState('')

  return <div className="border dark:border-neutral-700 rounded-md">
    <div className="flex items-center justify-between space-x-4 p-4">
      <SearchInput onChange={(e) => setSearch(e.target.value)} />
      <div className="dark:text-neutral-500">
        <a className="dark:text-white font-bold">{selectedUsers.length} </a>
        Users Selected
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm dark:text-neutral-500">
        <thead>
          <tr className="dark:bg-neutral-900 dark:text-white border-y dark:border-neutral-700">
            <th className="p-2 w-4">
              <input
                type="checkbox"
                checked={selectedUsers.length === users?.length}
                onChange={(e) =>
                  e.target.checked
                    ? setSelectedUsers(users?.map(u => u.userId) || [])
                    : setSelectedUsers([])}
              />
            </th>
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Standing</th>
            <th className="p-2 text-left">Joined At</th>
          </tr>
        </thead>
        <tbody>
          {/*Make better search functionality*/}
          {users?.filter(u => u.user.name?.includes(search)).map(user =>
            <tr key={user.userId} className="border-b border-neutral-700 last:border-none">
              <td className="w-4 p-2">
                <input
                  type="checkbox"
                  checked={selectedUsers.some(u => u === user.userId)}
                  onChange={(e) =>
                    e.target.checked
                      ? setSelectedUsers([...selectedUsers, user.userId])
                      : setSelectedUsers(selectedUsers.filter(u => u !== user.userId))
                  }
                />
              </td>
              <td className="dark:text-white p-2 flex items-center">
                {user.user.image && <img src={user.user.image} className="w-8 h-8 rounded-full mr-2" />}
                {user.user.name}
              </td>
              <td className="p-2">
                {user.standing || 'Good Standing'}
              </td>
              <td className="p-2">
                {user.joinedAt.toString()}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
}

export default UserSelectionTable
