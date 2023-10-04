import { InferType, Schema, ValidationError } from "yup"

type ValidationResponse<T> = [T, undefined, true] | [undefined, string, false]

export const isValid = async <T>(schema: Schema<T>, data: any): Promise<ValidationResponse<T>> => {
  try {
    const validatedData = await schema.validate(data)

    return [validatedData, undefined, true]
  } catch (e) {
    if (e instanceof ValidationError) return [undefined, e.message, false]

    return [undefined, 'An unknown error occurred', false]
  }
}
