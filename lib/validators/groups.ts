import { AllPermissionScopes } from "@/lib/permissions"
import * as yup from "yup"
import { CUIDSchema } from "./uuid"

export const CreateGroupBody = yup.object({
  name: yup.string().required(),
  permissions: yup
    .array(yup.string().oneOf(AllPermissionScopes).required())
    .required(),
})

export type CreateGroupBodyType = yup.InferType<typeof CreateGroupBody>

export const EditGroupBody = yup.object({
  orgGroupId: CUIDSchema.required(),
  name: yup.string().required(),
  permissions: yup
    .array(yup.string().oneOf(AllPermissionScopes).required())
    .required(),
})

export type EditGroupBodyType = yup.InferType<typeof EditGroupBody>

export const DeleteGroupBody = yup.object({
  orgGroupId: CUIDSchema.required(),
})

export type DeleteGroupBodyType = yup.InferType<typeof DeleteGroupBody>
