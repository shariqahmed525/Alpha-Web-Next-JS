import * as yup from 'yup'

export const UUIDSchema = yup.string().uuid('Invalid UUID').required()
export const CUIDSchema = yup.string().matches(/^c[a-z0-9]{24}$/)
