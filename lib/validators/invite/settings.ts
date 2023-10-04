import * as yup from 'yup'

export const AddUserSettingsSchema = yup.object({
  open: yup.boolean().required(),
  enablePassword: yup.boolean().required(),
  password: yup.string().required()
})

export type AddUserSettingsType = yup.InferType<typeof AddUserSettingsSchema>
