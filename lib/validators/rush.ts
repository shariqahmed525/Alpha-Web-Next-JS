import * as yup from 'yup'

export const NewRushBody = yup.object({
  name: yup.string().required(),
  phone: yup.string().required(),
  picture: yup.string().required(),
  grade: yup.string().oneOf(['Freshman', 'Sophomore', 'Junior', 'Senior']).required(),
  questionAnswers: yup.array(yup.object({
    q: yup.string().required(),
    a: yup.string().required()
  })).required()
})

export type NewRushBodyType = yup.InferType<typeof NewRushBody>

