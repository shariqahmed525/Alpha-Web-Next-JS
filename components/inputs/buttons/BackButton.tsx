import { useRouter } from "next/navigation"
import { MdArrowBack } from "react-icons/md"

const BackButton = () => {
  const router = useRouter()

  return <div
    className="flex items-center dark:text-neutral-300 cursor-pointer"
    onClick={() => router.back()}
  >
    <div className="mr-2">
      <MdArrowBack />
    </div>
    <div>
      Back
    </div>
  </div>
}

export default BackButton
