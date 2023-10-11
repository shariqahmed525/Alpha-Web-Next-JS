import { PutObjectCommand } from "@aws-sdk/client-s3"
import { s3 } from "../aws"
import path from "path"
import fs from 'fs'
import formidable from "formidable"
import mime from 'mime-types'

const Bucket = process.env.S3_BUCKET || ''

export async function StorageUploadObject(pathComponents: string[], fileMime: string, fileData: Buffer) {
  const fileExt = mime.extension(fileMime)
  const Key = path.join(...pathComponents) + '.' + fileExt

  await s3.send(new PutObjectCommand({
    Bucket,
    Key,
    Body: fileData,
    ACL: 'public-read'
  }))

  return Key
}

export async function StorageUploadOrgLogo(orgID: string, fileData: Buffer, fileMime: string) {
  return StorageUploadObject(['org', orgID, 'logo'], fileMime, fileData)
}

export async function StorageUploadOrgBanner(orgID: string, fileData: Buffer, fileMime: string) {
  return StorageUploadObject(['org', orgID, 'banner'], fileMime, fileData)
}

export async function StorageUploadRushPicture(rushId: string, fileData: Buffer, fileMime: string) {
  return StorageUploadObject(['rush', rushId], fileMime, fileData)
}

export function FileKeyToURL(key: string) {
  return `https://${Bucket}.s3.amazonaws.com/${key}`
}
