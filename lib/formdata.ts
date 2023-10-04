import { NextRequest } from "next/server";

const parseJSON = (j: any) => {
  try {
    return JSON.parse(String(j))
  } catch (e) {
    return undefined
  }
}

interface ParsedFile {
  buffer: Buffer,
  mime: string,
  originalName: string,
}

const parseFile = async (f: any): Promise<ParsedFile | undefined> => {
  if (!f) return undefined

  try {
    const buffer = Buffer.from(await f.arrayBuffer(), 'binary')
    return { buffer, mime: f.type, originalName: f.name }
  } catch (e) {
    return undefined
  }
}

function notNull<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

export const formdata = async <T>(req: NextRequest, fieldsKey = 'body', filesKey = ['files']) => {
  const body = await req.formData()

  // try to parse fields
  const fields = parseJSON(body.get(fieldsKey))

  let files: Record<typeof filesKey[number], ParsedFile[]> = {}
  for (const fk of filesKey) {
    // parse files
    // first get all files and try converting to buffer
    const parsedFiles = await Promise.all(body.getAll(fk).map(parseFile))
    // filter out any undefined files (files that failed) 
    files[fk] = parsedFiles.filter(notNull)
  }


  return { fields, files }
}
