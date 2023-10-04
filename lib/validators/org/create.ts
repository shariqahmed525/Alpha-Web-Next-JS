import * as yup from 'yup'
import { imageValidator } from '../images'

export const CreateOrgSchema = yup.object({
  name: yup.string().required(),
  readableId: yup.string().required().min(3),
  type: yup.mixed<'Fraternity' | 'Sorority' | 'Other'>().oneOf(['Fraternity', 'Sorority', 'Other']).required(),
  logo: imageValidator.optional()
})

export const CreateOrgFieldsSchema = yup.object({
  name: yup.string().required(),
  readableId: yup.string().required(),
  type: yup.mixed<'Fraternity' | 'Sorority' | 'Other'>().oneOf(['Fraternity', 'Sorority', 'Other']).required(),
})

export type CreateOrgType = yup.InferType<typeof CreateOrgSchema>
