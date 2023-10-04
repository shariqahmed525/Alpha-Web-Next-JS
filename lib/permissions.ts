
export type Permission = {
  name: string
  description: string
  scope: PermissionScopes
}

export const PermissionsInfoList = [
  {
    name: 'Admin',
    description: 'Can do everything',
    scope: 'admin',
  },
  {
    name: 'Group Admin',
    description: 'Can manage groups and group members',
    scope: 'group_admin'
  }
] as const

export type PermissionScopes = typeof PermissionsInfoList[number]['scope']

export const AllPermissionScopes = PermissionsInfoList.map(p => p.scope)
