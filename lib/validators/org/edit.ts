import * as yup from 'yup'
import { imageValidator } from '../images'

export const EditOrgSchema = yup.object({
  name: yup.string().required('Name is required'),
  type: yup.mixed<'Fraternity' | 'Sorority' | 'Other'>().oneOf(['Fraternity', 'Sorority', 'Other']).required(),
  logo: imageValidator.optional(),
  banner: imageValidator.optional(),
})

export const EditOrgFieldsSchema = yup.object({
  name: yup.string().required('Name is required'),
  type: yup.mixed<'Fraternity' | 'Sorority' | 'Other'>().oneOf(['Fraternity', 'Sorority', 'Other']).required(),
})

export const EditOrgRushSettings = yup.object({
  rushOpen: yup.boolean().required(),
  rushQuestions: yup.array().of(yup.string().required()).required(),
  rushCompletion: yup.string(),
})

export type EditOrgRushSettingsType = yup.InferType<typeof EditOrgRushSettings>
