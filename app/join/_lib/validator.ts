import * as yup from 'yup'

export const JoinOrgSchema = yup.object({
  readableId: yup.string().required().min(3),
  password: yup.string().required()
})

export type JoinOrgSchemaType = yup.InferType<typeof JoinOrgSchema>
