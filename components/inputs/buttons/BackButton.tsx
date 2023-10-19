import { useRouter } from "next/navigation"
import { MdArrowBack } from "react-icons/md"

interface BackButtonProps {
  noText?: boolean
}

const BackButton = ({noText} : BackButtonProps) => {
  const router = useRouter()

  return <div
    className="flex items-center dark:text-neutral-300 cursor-pointer"
    onClick={() => router.back()}
  >
    <div className="mr-2">
      <MdArrowBack />
    </div>
    {
      !noText &&
    <div>
      Back
    </div>
    }
  </div>
}

export default BackButton
