'use client';

import { fetcher } from "@/lib/swrMethods"
import { OrgGroup } from "@prisma/client"
import useSWR from 'swr'
import OrgGroupPage from "./_components/GroupPage"
import { useState } from "react"
import CreateOrgGroupPage from "./_components/NewGroup";
import { MdAdd, MdArrowForward, MdArrowRight, MdOutlineCreate, MdPerson } from "react-icons/md";
import { useRouter } from "next/navigation";
import { Heading, SubHeading } from "@/components/text/Headings";
import Link from "next/link";
import BasicButton from "@/components/inputs/buttons/BasicButton";
import { Table, TableBody, TableContainer, TableHead, TableRow } from "@/components/tables/TableComponents";
import BaseCard from "@/components/cards/BaseCard";


const OrgGroupsPage = ({ params }: { params: { orgID: string } }) => {
  const { data: groups } = useSWR(`/api/org/${params.orgID}/groups`, fetcher<OrgGroup[]>)
  const router = useRouter()

  if (!groups) return <div>Loading</div>

  return (
    <div className="w-full h-full flex items-center justify-center">
      <BaseCard className="p-6 py-12">
        <div className="w-full h-full flex flex-col dark:bg-black space-y-2">
          <div className="flex flex-col gap-y-4 mb-3">
            <SubHeading>Default Group</SubHeading>
            {groups.filter(g => g.defaultGroup).map(g =>
              <div
                key={g.id}
                className="p-4 rounded-xl dark:bg-neutral-800 bg-neutral-900  flex items-center px-4 cursor-pointer hover:dark:bg-neutral-700 hover:bg-neutral-600 transition-all"
                onClick={() => router.push(`/orgs/${params.orgID}/settings/groups/edit/${g.id}`)}
              >
                <div className="mr-4">
                  <MdPerson color="white" size={32} />
                </div>
                <div className="grow">
                  <div className="font-bold text-[white]">{g.name}</div>
                  <div className="text-sm dark:text-neutral-200 text-[white]/80">Everyone who joins will automatically be added to this group.</div>
                </div>
                <div>
                  <MdArrowForward color="white" size={24} />
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-col ">
            <SubHeading>Other Groups</SubHeading>
            <div className="space-y-4 p-2">
              <div
                className="p-2 rounded-xl dark:bg-neutral-800 bg-neutral-900 flex items-center px-4 cursor-pointer hover:bg-neutral-600 hover:dark:bg-neutral-700 transition-all"
                onClick={() => router.push(`/orgs/${params.orgID}/settings/groups/create`)}
              >
                <div className="mr-4 p-1 border-2 border-dashed dark:border-white rounded-md">
                  <MdAdd color="white" size={24} />
                </div>
                <div className="grow">
                  <div className="font-medium text-[white]">Create New Group</div>
                </div>
                <div>
                  {/* <MdArrowForward size={20} /> */}
                </div>
              </div>
              <div className="px-2 space-y-4">
                {groups.filter(g => !g.defaultGroup).map(g =>
                  <div
                    key={g.id}
                    className="p-2 rounded-xl dark:bg-neutral-800  flex items-center px-4 cursor-pointer hover:dark:bg-neutral-700 transition-all"
                    onClick={() => router.push(`/orgs/${params.orgID}/settings/groups/edit/${g.id}`)}
                  >
                    <div className="mr-4">
                      <MdPerson size={24} />
                    </div>
                    <div className="grow">
                      <div className="font-medium">{g.name}</div>
                    </div>
                    <div>
                      <MdArrowForward size={20} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </BaseCard>
    </div>
  )


  //
  // const { data: groups, isLoading } = useSWR(`/api/org/${params.orgID}/groups`, fetcher<OrgGroup[]>)
  //
  // const router = useRouter()
  //
  // if (isLoading) return <div className="w-full h-full flex items-center justify-center">
  //   <div>Loading...</div>
  // </div>
  //
  // // const groupId = selectedGroup == null
  // //   ? undefined
  // //   : selectedGroup === 'new'
  // //     ? undefined
  // //     : selectedGroup.id
  //
  // return <div className="flex w-full h-full">
  //   <div className="shrink space-y-2 mr-4">
  //     {groups?.map(g =>
  //       <div
  //         key={g.id}
  //         onClick={() => router.push(`/orgs/${params.orgID}/settings/groups/edit/${g.id}`)}
  //         className={`px-4 py-2 bg-neutral-900 rounded-md cursor-pointer hover:bg-neutral-800 transition-all whitespace-nowrap $`}>
  //         {g.name}
  //       </div>
  //     )}
  //     <div
  //       onClick={() => setSelectedGroup('new')}
  //       className={`flex items-center gap-2 px-2 py-2 bg-blue-500 rounded-md cursor-pointer hover:bg-neutral-800 transition-all whitespace-nowrap ${selectedGroup == 'new' ? 'dark:bg-blue-500' : ''}`}>
  //       <MdAdd />
  //       New Group
  //     </div>
  //   </div>
  //   <div className="grow">
  //     {selectedGroup !== null ?
  //       selectedGroup === 'new'
  //         ? <CreateOrgGroupPage navigate={g => setSelectedGroup(g)} />
  //         : <OrgGroupPage group={selectedGroup} />
  //       : null
  //     }
  //   </div>
  // </div >
}

export default OrgGroupsPage
