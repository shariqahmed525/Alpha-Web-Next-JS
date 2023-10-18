'use client';

import { useSession, signOut } from "next-auth/react"
import { redirect, useParams, usePathname, useRouter } from "next/navigation"
import NavComponent from "./NavComponent";
import Link from "next/link";
import { MdDirectionsRun, MdLogin, MdPerson, MdSettings } from "react-icons/md";
import { ReactNode, useEffect, useRef, useState } from "react";

interface ItemProps {
  href: string
  title: string
  image?: string
  icon?: ReactNode
}

const NoUserPages = ['', '/']

const PageInfo: Record<string, { icon: ReactNode, title: string, key: string }> = {
  rush: {
    icon: <MdDirectionsRun size={22} />,
    title: 'Rush',
    key: 'rush'
  },
  settings: {
    icon: <MdSettings size={22} />,
    title: 'Settings',
    key: 'settings'
  },
  members: {
    icon: <MdPerson size={22} />,
    title: 'Members',
    key: 'members'
  }
}

function usePrevious<T>(value: T) {
  const ref = useRef<T>();
  useEffect(() => {
    ref.current = value; //assign the value of ref to the argument
  }, [value]); //this code will run when the value of 'value' changes
  return ref.current; //in the end, return the current ref value.
}

const NavbarItem = ({ href, title, image, icon }: ItemProps) => {
  const pTitle = usePrevious(title)
  const pImage = usePrevious(image)
  const pIcon = usePrevious(icon)
  const animateIn = pTitle !== undefined && pTitle !== title
  return <div className="flex animate-navbar-in">
    <div className="mx-4 dark:text-neutral-500 font-thin">/</div>
    <div className="relative">
      <Link key={pTitle} href={href} className="absolute inset-0">
        <div className={`flex items-center ${!animateIn ? '' : 'animate-scroll-out'}`}>
          {!!pIcon && <div className="mr-2">
            {pIcon}
          </div>}
          {pImage && <img src={pImage} className="rounded-full mr-2 h-6 w-6" />}
          <div className="font-semibold">{pTitle}</div>
        </div>
      </Link>
      <Link key={"p" + title} href={href}>
        <div className={`flex items-center ${!animateIn ? '' : 'animate-scroll-in'}`}>
          {!!icon && <div className="mr-2">
            {icon}
          </div>}
          {image && <img src={image} className="rounded-full mr-2 h-6 w-6" />}
          <div className="font-semibold">{title}</div>
        </div>
      </Link>
    </div>
  </div>
}

const Navbar = () => {
  const session = useSession()
  const params = useParams()
  const pathname = usePathname()
  const router = useRouter()
  const { data, status } = useSession({ required: false })
  const noUser = NoUserPages.includes(pathname)
  const selectedOrg = params.orgID ? data?.user.orgs.find(o => o.id === params.orgID) : null
  const selectedPage = PageInfo[pathname.split('/')[3] || ''] || undefined

  const handleOnSignOut = async () => {
    await signOut({ redirect: false }).then(() => {
      router.push("/"); // Redirect to the dashboard page after signing out
    });
  }

  return <div className="w-full h-16 p-4 fixed bg-white dark:bg-black border-b dark:border-neutral-500 overflow-hidden">
    <div className="flex items-center justify-start absolute inset-y-0 left-4">
      <Link href="/">
        <div className="text-2xl">α</div>
      </Link>
      {/* <div className="flex animate-navbar-in"> */}
      {/*   <div className="mx-4 dark:text-neutral-500 font-thin">/</div> */}
      {/*   <Link href="/orgs"> */}
      {/*     <NavComponent title={data?.user.name} image={data?.user.image} /> */}
      {/*   </Link> */}
      {/* </div> */}
      {status !== 'loading' && !noUser &&
        <NavbarItem
          href="/profile"
          title={data?.user?.name || ''}
          image={data?.user?.image || undefined}
        />}
      {selectedOrg && <NavbarItem
        href={`/orgs/${selectedOrg.id}`}
        title={selectedOrg.name}
        image={selectedOrg.logo ? process.env.NEXT_PUBLIC_CDN + selectedOrg.logo : undefined}
      />}
      {status !== 'loading' && selectedPage &&
        <NavbarItem
          href={`/orgs/${selectedOrg?.id}/${pathname.split('/')[3]}`}
          title={selectedPage.title}
          icon={selectedPage.icon}
        />
      }
    </div>
    {noUser &&
      <>
        <div className="m-auto flex gap-4 justify-center items-center h-full">
          <div>Home</div>
          <div>Features</div>
          <div>Pricing</div>
        </div>
        <div className="absolute inset-y-0 right-4 flex items-center justify-center">
          {data?.user
            ? <Link href="/profile">
              <img
                src={data?.user.image || '/images/default-profile.png'}
                className="rounded-full w-8 h-8"
              />
            </Link>
            : <Link href="/login">
              <div className="px-4 py-2 dark:bg-neutral-900 hover:dark:bg-neutral-800 transition-all cursor-pointer rounded-md flex items-center justify-center gap-2">
                <MdLogin />
                Login
              </div>

            </Link>
          }
        </div>
      </>
    }
    {
      session?.data &&
      <button onClick={handleOnSignOut} className="absolute right-10">
        <p>Sign Out</p>
      </button>
    }

  </div>
}

export default Navbar
