import * as yup from 'yup'

export const AcceptInviteSchema = yup.object({
  inviteID: yup.string().required()
})

export type AcceptInviteSchemaType = yup.InferType<typeof AcceptInviteSchema>
