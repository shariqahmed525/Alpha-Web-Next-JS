import { Table, TableBody, TableContainer, TableHead, TableRow } from "@/components/tables/TableComponents"
import { RushUser } from "@prisma/client"

interface Props {
  rushes: RushUser[]
}

const RushTable = ({ rushes }: Props) => {
  return <TableContainer>
    <Table>
      <TableHead>
        <th></th>
        <th>Name</th>
        <th>Likes</th>
        <th>Comments</th>
      </TableHead>
      <TableBody>

        {rushes.map(r =>
          <TableRow key={r.id}>
            <td>
              <img src={process.env.NEXT_PUBLIC_CDN + r.picture} />
            </td>
          </TableRow>
        )}
      </TableBody>
    </Table>
  </TableContainer>
}

export default RushTable
