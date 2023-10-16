
interface OrgCardProps {
  name: string
  standing: string
  memberCount: number
  logo?: string | null
}

const OrgCard = ({ name, standing, memberCount, logo }: OrgCardProps) =>
  <div
    className="w-full rounded-lg border dark:border-neutral-700 flex dark:bg-black"
  >
    {logo &&
      <div className="p-4 border-r dark:border-neutral-700 flex items-center justify-center">
        <img src={process.env.NEXT_PUBLIC_CDN + logo} className="object-cover w-16 h-16" />
      </div>
    }
    <div className="grow grid grid-cols-2">
      <div className="col-span-2 border-b dark:border-neutral-700 p-2">
        <div className="font-bold text-xs dark:text-neutral-500">NAME</div>
        <div className="font-bold text-xl">
          {name}
        </div>
      </div>
      <div className="border-r dark:border-neutral-700 p-2">
        <div className="font-bold text-xs dark:text-neutral-500">STATUS</div>
        {standing}
      </div>
      <div className="p-2">
        <div className="font-bold text-xs dark:text-neutral-500">MEMBERS</div>
        {memberCount}
      </div>
    </div>
  </div>

export default OrgCard
