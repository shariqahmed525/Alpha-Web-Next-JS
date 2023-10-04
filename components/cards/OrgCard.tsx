
interface OrgCardProps {
  name: string
  logo?: string | null
}

const OrgCard = ({ name, logo }: OrgCardProps) =>
  <div
    className="max-w-xs w-full h-full px-4 rounded-lg border dark:border-neutral-800 flex items-center font-extrabold text-xl"
  >
    {logo && <div className="w-8 h-8 mr-4">
      <img src={process.env.NEXT_PUBLIC_CDN + logo} />
    </div>}
    <div className="py-4">
      {name}
    </div>
  </div>

export default OrgCard
