import { lazy } from 'react'
import type { Routes } from '@/@types/routes'
import { DEV_ADMIN } from '@/constants/roles.constant'

const pageRoutes: Routes = [
    {
        key: 'pages',
        path: `/pages`,
        component: lazy(() => import('@/views/pages/PageList')),
        authority: [DEV_ADMIN],
        meta: {
            pageName: 'Páginas',
            requiredPermission: 'read',
        },
    },
    {
        key: 'pageNew',
        path: `/pages/page-new`,
        component: lazy(() => import('@/views/pages/PageNew')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Crear página',
            pageName: 'Páginas',
            requiredPermission: 'create',
        },
    },
    {
        key: 'pageEdit',
        path: `/pages/page-edit/:pageId`,
        component: lazy(() => import('@/views/pages/PagesEdit')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Editar página',
            pageName: 'Páginas',
            requiredPermission: 'update',
        },
    }
]

export default pageRoutes
