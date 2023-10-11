'use client';

import { CreateInviteRequest, ListInvitesResponse } from '@/app/api/org/[orgID]/invites/route';
import BasicButton from '@/components/inputs/buttons/BasicButton';
import { Table, TableBody, TableContainer, TableHead, TableHeaderContainer, TableRow } from '@/components/tables/TableComponents';
import { fetcher, poster } from '@/lib/swrMethods';
import { useParams } from 'next/navigation'
import useSWR from 'swr'
import useSWRMutation from 'swr/mutation'


const InviteTable = () => {
  const params = useParams()
  const { data, mutate } = useSWR<ListInvitesResponse>(`/api/org/${params.orgID}/invites`, fetcher)

  const { trigger: createInvite, isMutating } = useSWRMutation(
    `/api/org/${params.orgID}/invites`,
    poster<CreateInviteRequest>,
    {
      onSuccess: () => mutate()
    }
  )

  return <TableContainer>
    <TableHeaderContainer>
      <BasicButton text="Create Invites" onClick={() => createInvite({ count: 1 })} />
    </TableHeaderContainer>
    <Table>
      <TableHead>
        <th className="p-4">Invite ID</th>
        <th className="p-4">Link</th>
        <th className="p-4">Actions</th>
      </TableHead>
      <TableBody>
        {data?.map(invite => <TableRow key={invite.id}>
          <td className="p-4">{invite.id}</td>
          <td className="p-4">Copy Link</td>
          <td className="p-4">delete</td>
        </TableRow>
        )}
      </TableBody>
    </Table>
  </TableContainer>
}

export default InviteTable
