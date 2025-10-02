import { lazy } from 'react'
import type { Routes } from '@/@types/routes'
import { DEV_ADMIN, STORE_ADMIN, STORES_ADMIN } from '@/constants/roles.constant'

const storeRoutes: Routes = [
    {
        key: 'stores',
        path: `/stores`,
        component: lazy(() => import('@/views/stores/StoreList')),
        authority: [DEV_ADMIN, STORES_ADMIN, STORE_ADMIN],
        meta: {
            pageName: 'Tiendas',
            requiredPermission: 'read',
        },
    },
    {
        key: 'storeNew',
        path: `/stores/store-new`,
        component: lazy(() => import('@/views/stores/StoreNew')),
        authority: [DEV_ADMIN, STORES_ADMIN],
        meta: {
            header: 'Crear tienda',
            pageName: 'Tiendas',
            requiredPermission: 'create',
        },
    },
    {
        key: 'storesEdit',
        path: `/stores/store-edit/:storeId`,
        component: lazy(() => import('@/views/stores/StoreEdit')),
        authority: [DEV_ADMIN, STORES_ADMIN],
        meta: {
            header: 'Editar Tienda',
            pageName: 'Tiendas',
            requiredPermission: 'update',
        },
    }
]

export default storeRoutes
