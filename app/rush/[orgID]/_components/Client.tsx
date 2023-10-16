'use client'

import Webcam from 'react-webcam'
import { Org } from "@prisma/client"
import { useRef, useState } from "react"
import BaseCard from '@/components/cards/BaseCard'
import { Heading, SubHeading } from '@/components/text/Headings'
import TextInput from '@/components/inputs/TextInput'
import BasicButton from '@/components/inputs/buttons/BasicButton'
import { useForm } from 'react-hook-form'
import { NewRushBody, NewRushBodyType } from '@/lib/validators/rush'
import { yupResolver } from '@hookform/resolvers/yup'
import useMutation from 'swr/mutation'
import { putter } from '@/lib/swrMethods'
import { useRouter } from 'next/navigation'
import { signIn, useSession } from 'next-auth/react'
import Select from '@/components/inputs/Select'

interface Props {
  org: Org
}

interface QA {
  q: string
  a: string
}

const RushClientPage = ({ org }: Props) => {
  useSession({ required: true, onUnauthenticated: () => signIn() })

  const webcamRef = useRef<Webcam>(null)
  const router = useRouter()

  const { trigger } = useMutation(`/api/org/${org.id}/rush`, putter<NewRushBodyType>, {
    onSuccess: () => {
      router.push(`/rush/${org.id}/success`)
    }
  })

  const [photo, setPhoto] = useState<string | undefined>(undefined)
  const [qa, setQA] = useState<QA[]>(org.rushQuestions.map(q => ({ q, a: '' })))

  const { register, handleSubmit } = useForm({
    resolver: yupResolver(NewRushBody.omit(['questionAnswers', 'picture']), {})
  })

  const takePhoto = () => {
    if (!webcamRef.current) return

    setPhoto(webcamRef.current.getScreenshot() || undefined)
  }

  const updateQA = (index: number, value: string) => {
    const newQA = [...qa]
    newQA[index].a = value
    setQA(newQA)
  }

  const onSubmit = (data: Omit<NewRushBodyType, "picture" | 'questionAnswers'>) => {
    if (!photo) return

    trigger({
      picture: photo,
      questionAnswers: qa,
      ...data
    })
  }

  return <form onSubmit={handleSubmit(onSubmit)} className="h-full overflow-hidden">
    <div className={`max-w-md m-auto flex flex-col items-center justify-evenly transition-all duration-500 ${photo ? 'h-32 my-8' : 'h-full my-0'}`}>
      {photo
        ? <img
          src={photo}
          onClick={() => setPhoto(undefined)}
          className='h-full object-contain cursor-pointer'
        />
        : <Webcam
          ref={webcamRef}
          className='max-w-xs w-full'
          screenshotFormat='image/jpeg'
          videoConstraints={{
            width: 1080,
            height: 1920,
            facingMode: 'user',
            aspectRatio: 16 / 9,
          }}
        />
      }
      {!photo &&
        <div
          className={'shrink-0 rounded-full border-4 dark:border-white h-16 w-16 dark:hover:bg-white cursor-pointer'}
          onClick={takePhoto}
        />
      }
    </div>
    <div className="max-w-md m-auto px-4" style={{ height: photo ? 'auto' : '0' }}>
      <BaseCard className='p-4 space-y-2'>
        <div>
          <SubHeading>Name</SubHeading>
          <TextInput {...register('name')} />
        </div>
        <div>
          <SubHeading>Phone</SubHeading>
          <TextInput {...register('phone')} />
        </div>
        <div>
          <SubHeading>Grade</SubHeading>
          <Select {...register('grade')}>
            <option>Freshman</option>
            <option>Sophmore</option>
            <option>Junior</option>
            <option>Senior</option>
          </Select>
        </div>
        {qa.map(({ q, a }, i) =>
          <div key={q}>
            <SubHeading>{q}</SubHeading>
            <TextInput value={a} onChange={e => updateQA(i, e.currentTarget.value)} />
          </div>
        )}
        <BasicButton text="Submit" />
      </BaseCard>
    </div>
  </form>
}

export default RushClientPage
