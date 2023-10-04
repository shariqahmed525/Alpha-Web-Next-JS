import { AllPermissionScopes } from '@/lib/permissions';
import * as yup from 'yup';
import { UUIDSchema } from '../uuid';

export const CreateInviteSchema = yup.object({
  count: yup.number().positive().required(),
  permissions: yup.array(yup.string().oneOf(AllPermissionScopes)),
  users: yup.array(UUIDSchema)
})
