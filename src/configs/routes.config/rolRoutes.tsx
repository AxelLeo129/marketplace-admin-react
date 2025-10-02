import { lazy } from 'react'
import type { Routes } from '@/@types/routes'
import { DEV_ADMIN } from '@/constants/roles.constant'

const rolRoutes: Routes = [
    {
        key: 'roles',
        path: `/roles`,
        component: lazy(() => import('@/views/roles/RolList')),
        authority: [DEV_ADMIN],
        meta: {
            pageName: 'Roles',
            requiredPermission: 'read',
        },
    },
    {
        key: 'rolNew',
        path: `/roles/rol-new`,
        component: lazy(() => import('@/views/roles/RolNew')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Crear rol',
            pageName: 'Roles',
            requiredPermission: 'create',
        },
    },
    {
        key: 'rolEdit',
        path: `/roles/rol-edit/:rolId`,
        component: lazy(() => import('@/views/roles/RolesEdit')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Editar rol',
            pageName: 'Roles',
            requiredPermission: 'update',
        },
    }
]

export default rolRoutes
