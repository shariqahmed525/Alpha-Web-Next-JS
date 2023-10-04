import * as yup from 'yup'

export const imageValidator = yup.mixed<FileList>()
  .test('isFileList', 'Invalid format', files => {
    if (!files) return false

    for (let i = 0; i < files.length; i++) {
      console.log(files[i], files[i] instanceof Blob)
      if (!(files[i] instanceof Blob)) return false
    }

    return true
  })
  .test('isSupportedImage', 'Unsupported image format', (v) => {
    if (!(v instanceof FileList)) return false
    if (v.length === 0) return true

    const file = v[0]
    const supportedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif']
    if (!supportedTypes.includes(file.type)) return false

    return true
  })
