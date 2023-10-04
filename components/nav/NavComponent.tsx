
interface Props {
  image?: string | null;
  title?: string | null
}

const NavComponent = ({ image, title }: Props) => {
  return <div className="flex items-center">
    {image && <img src={image} className="rounded-full mr-2 h-6 w-6" />}
    <div className="font-semibold">{title}</div>
  </div>
}

export default NavComponent
