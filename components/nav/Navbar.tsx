'use client';

import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { ListUserOrgs } from "@/lib/controllers/userOrg"
import { getServerSession } from "next-auth"
import { useSession } from "next-auth/react"
import { redirect, useParams, usePathname } from "next/navigation"
import NavComponent from "./NavComponent";
import Link from "next/link";


const Navbar = () => {
  const params = useParams()
  const { data } = useSession({ required: true })

  const selectedOrg = params.orgID ? data?.user.orgs.find(o => o.id === params.orgID) : null

  return <div className="w-full flex justify-between p-4 dark:bg-black">
    <div className="flex items-center">
      <div className="text-2xl">α</div>
      <div className="mx-4 dark:text-neutral-500 font-thin">/</div>
      <Link href="/orgs">
        <NavComponent title={data?.user.name} image={data?.user.image} />
      </Link>
      {selectedOrg && <>
        <div className="mx-4 dark:text-neutral-500 font-thin">/</div>
        <Link href={`/orgs/${selectedOrg.id}`}>
          <NavComponent
            title={selectedOrg.name}
            image={selectedOrg.logo ? process.env.NEXT_PUBLIC_CDN + selectedOrg.logo : undefined}
          />
        </Link>
      </>}
    </div>
  </div>
}

export default Navbar
