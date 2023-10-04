import useSWRMutation from 'swr/mutation'
import { poster } from '../swrMethods'
import { FieldValues, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { AnyObject, ObjectSchema } from 'yup'

export const useBasicForm = (endpoint: string, schema: ObjectSchema<FieldValues, AnyObject, any, "">) => {
  const { trigger, isMutating: isLoading } = useSWRMutation(endpoint, poster<typeof schema>)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  })

  return { register, isLoading, handleSubmit, errors, trigger }
}
