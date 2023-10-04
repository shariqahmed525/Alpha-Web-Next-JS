'use client';

import BasicButton from '@/components/inputs/buttons/BasicButton';
import { poster } from '@/lib/swrMethods';
import useSWRMutation from 'swr/mutation'

interface Props {
  inviteID: string
}

const AcceptButton = ({ inviteID }: Props) => {
  const { trigger } = useSWRMutation(`/invite/${inviteID}/join`, poster<>)

  return <BasicButton text="Accept Invite" onClick={() => trigger({ inviteID })} />
}

export default AcceptButton
