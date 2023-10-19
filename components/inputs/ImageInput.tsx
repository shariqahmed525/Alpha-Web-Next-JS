import { ForwardedRef, HTMLProps, forwardRef, useMemo } from "react"
import { MdOutlineFileUpload } from 'react-icons/md'

interface ImageInputProps extends HTMLProps<HTMLInputElement> {
  imageName: string
  preview?: File
}

const ImageInput = ({ imageName, className, preview, ...props }: ImageInputProps, ref: ForwardedRef<HTMLInputElement>) => {
  const previewUrl = useMemo(() =>
    preview ? URL.createObjectURL(preview) : undefined,
    [preview])


  return <div className="w-full flex flex-col items-center justify-center">
    <label
      htmlFor={props.id}
      className={`border-2 flex items-center justify-center border-dashed dark:border-neutral-700 rounded-lg hover:dark:bg-neutral-800 cursor-pointer transition-all ${className}`}
    >
      {previewUrl
        ? <img alt="uploaded file" src={previewUrl} className="w-full h-full object-cover rounded-lg hover:opacity-50 opacity-100 transition-all" />
        : <div>
          <MdOutlineFileUpload size={24} className="dark:text-neutral-500 text-neutral-950" />
        </div>}
      <input ref={ref} type="file" className="hidden" {...props} />
    </label>
    <div className="mt-2 text-sm">{imageName}</div>
  </div>
}

export default forwardRef(ImageInput)

interface SimpleImageInputProps extends HTMLProps<HTMLInputElement> {
  preview?: File
}

const SimpleImageInputNoRef = ({ preview, ...props }: SimpleImageInputProps, ref: ForwardedRef<HTMLInputElement>) => {
  const previewUrl = useMemo(() =>
    preview ? URL.createObjectURL(preview) : undefined,
    [preview])

  return <label htmlFor={props.id} className={`w-full h-full ${!preview && 'border-2'} border-dashed dark:border-neutral-700 rounded-lg cursor-pointer hover:dark:bg-neutral-800 transition-all`}>
    {previewUrl && <img alt="uploaded image" src={previewUrl} className="" />}
    <input ref={ref} type={'file'} className="hidden" {...props} />
  </label>
}

export const SimpleImageInput = forwardRef(SimpleImageInputNoRef)
