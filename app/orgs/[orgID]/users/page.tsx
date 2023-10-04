import BaseCard from "@/components/cards/BaseCard"
import SearchInput from "@/components/inputs/SearchInput"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import { Table, TableBody, TableContainer, TableHead, TableHeaderContainer, TableRow } from "@/components/tables/TableComponents"
import { Heading } from "@/components/text/Headings"
import { ListOrgUsers } from "@/lib/controllers/userOrg"
import Link from "next/link"

const OrgUsersPage = async ({ params }: { params: { orgID: string } }) => {
  const users = await ListOrgUsers(params.orgID, true)

  return <div className="w-full h-full flex flex-col dark:bg-black">
    <div className="w-full border-b dark:border-neutral-700 p-4 dark:bg-black">
      <div className="max-w-screen-xl w-full m-auto flex items-end justify-between">
        <Heading>Users</Heading>
        <div>
          <Link href={`/orgs/${params.orgID}/users/add`}>
            <BasicButton text="Add Users" />
          </Link>
        </div>
      </div>
    </div>
    <div className="py-4 grow w-full max-w-screen-xl m-auto">
      <TableContainer>
        <TableHeaderContainer>
          <SearchInput />
        </TableHeaderContainer>
        <Table>
          <TableHead>
            <th className="p-4 py-3">Name</th>
            <th>Joined At</th>
            <th>Groups</th>
            <th>Standing</th>
            <th>Actions</th>
          </TableHead>
          <TableBody>
            {users.map(orgUser =>
              <TableRow>
                <td className="flex items-center p-4 dark:text-white">
                  {orgUser.user.image && <img src={orgUser.user.image} className="w-8 h-8 rounded-full mr-4" />}
                  {orgUser.user.name}
                </td>
                <td>{orgUser.joinedAt.toDateString()}</td>
                <td>{orgUser.groups.length} Groups</td>
                <td>{orgUser.standing || 'No Standing'}</td>
                <td>Actions</td>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  </div>
}

export default OrgUsersPage
