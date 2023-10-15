import BaseCard from "@/components/cards/BaseCard"
import SearchInput from "@/components/inputs/SearchInput"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import { Table, TableBody, TableContainer, TableHead, TableHeaderContainer, TableRow } from "@/components/tables/TableComponents"
import { Heading } from "@/components/text/Headings"
import { ListOrgUsers } from "@/lib/controllers/userOrg"
import Link from "next/link"
import { MdAdd } from "react-icons/md"

const OrgUsersPage = async ({ params }: { params: { orgID: string } }) => {
  const users = await ListOrgUsers(params.orgID, true)

  return <div className="w-full h-full flex flex-col p-4 space-y-4">
    <div className="max-w-screen-xl w-full flex items-end justify-between">
      <Heading>Members</Heading>
      <div>
        <Link href={`/orgs/${params.orgID}/members/add`}>
          <BasicButton icon={<MdAdd size={20} />} text="Invite Members" />
        </Link>
      </div>
    </div>
    <div className="grow w-full">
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
              <TableRow key={orgUser.userId}>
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
