'use client';

import BaseCard from "@/components/cards/BaseCard";
import BasicButton from "@/components/inputs/buttons/BasicButton";
import { Org } from "@prisma/client";
import { useEffect, useState } from "react";
import { MdContentCopy, MdDownload, MdFullscreen, MdFullscreenExit } from "react-icons/md";
import QRCode from "react-qr-code";

interface Props {
  org: Org
}

const ClientInvite = ({ org }: Props) => {
  const [fullscreen, setFullscreen] = useState(false)
  const [minimized, setMinimized] = useState(false)

  const rushURL = `${process.env.NEXT_PUBLIC_HOSTNAME}/rush/${org.id}`

  const copyLink = () => {
    navigator.clipboard.writeText(rushURL)
  }

  useEffect(() => {
    let minTimeout: NodeJS.Timeout

    const mouseMoved = () => {
      clearTimeout(minTimeout)
      setMinimized(false)

      minTimeout = setTimeout(() => setMinimized(true), 2500)
    }

    document.addEventListener('mousemove', mouseMoved)

    return () => document.removeEventListener('mousemove', mouseMoved)
  }, [])

  return <div className={`w-full h-full flex items-center justify-center transition-all ${fullscreen ? 'fixed inset-0 dark:bg-neutral-900 z-50' : ''}`}>
    <div className="w-96 space-y-2">
      <BaseCard>
        <div className="p-4 flex flex-col items-center justify-center gap-4 border-b dark:border-neutral-800">
          <div className="flex gap-2">
            {org.logo && <img className="w-8 h-8" src={process.env.NEXT_PUBLIC_CDN + org.logo} />}
            <div className="font-bold text-2xl">
              {org.name}
            </div>
          </div>
          <div className="border dark:border-neutral-700">
            <QRCode value={rushURL} />
          </div>
          <div className="text-center dark:text-neutral-300">Scan the QR code to rush</div>
        </div>
      </BaseCard>
      <div className="grid grid-cols-2 gap-2 transition-all overflow-hidden duration-500" style={{ maxHeight: fullscreen && minimized ? '0' : '8rem' }} >
        <BaseCard className="col-span-2">
          <BasicButton
            text="Copy Link"
            icon={<MdContentCopy />}
            onClick={copyLink}
          />
        </BaseCard>
        <BaseCard>
          <BasicButton
            text="Save Invite"
            icon={<MdDownload />}
          />
        </BaseCard>
        <BaseCard>
          <BasicButton
            text="Fullscreen"
            onClick={() => setFullscreen(!fullscreen)}
            icon={fullscreen ? <MdFullscreenExit /> : <MdFullscreen />}
          />
        </BaseCard>
      </div>
    </div>
  </div>
}

export default ClientInvite
