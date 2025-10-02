import { lazy } from 'react'
import type { Routes } from '@/@types/routes'
import { DEV_ADMIN } from '@/constants/roles.constant'

const userRoutes: Routes = [
    {
        key: 'users',
        path: `/users`,
        component: lazy(() => import('@/views/users/UserList')),
        authority: [DEV_ADMIN],
        meta: {
            pageName: 'Usuarios',
            requiredPermission: 'read',
        },
    },
    {
        key: 'userNew',
        path: `/users/user-new`,
        component: lazy(() => import('@/views/users/UserNew')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Crear usuario',
            pageName: 'Usuarios',
            requiredPermission: 'create',
        },
    },
    {
        key: 'userEdit',
        path: `/users/user-edit/:userId`,
        component: lazy(() => import('@/views/users/UserEdit')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Editar usuario',
            pageName: 'Usuarios',
            requiredPermission: 'update',
        },
    }
]

export default userRoutes
