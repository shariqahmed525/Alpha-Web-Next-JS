import { isCuid } from '@paralleldrive/cuid2'
import * as yup from 'yup'

export const UUIDSchema = yup.string().uuid('Invalid UUID').required()
export const CUIDSchema = yup.string().test((v) => isCuid(v || ''))
