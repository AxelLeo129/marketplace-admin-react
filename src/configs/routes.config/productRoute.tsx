import { lazy } from 'react'
import type { Routes } from '@/@types/routes'
import { DEV_ADMIN, STORE_ADMIN, STORES_ADMIN } from '@/constants/roles.constant'

const productRoutes: Routes = [
    {
        key: 'products',
        path: `/products`,
        component: lazy(() => import('@/views/products/ProductList')),
        authority: [DEV_ADMIN, STORES_ADMIN, STORE_ADMIN],
        meta: {
            pageName: 'Productos',
            requiredPermission: 'read',
        },
    },
    {
        key: 'productNew',
        path: `/products/product-new`,
        component: lazy(() => import('@/views/products/ProductNew')),
        authority: [DEV_ADMIN, STORES_ADMIN],
        meta: {
            header: 'Crear producto',
            pageName: 'Productos',
            requiredPermission: 'create',
        },
    },
    {
        key: 'productsEdit',
        path: `/products/product-edit/:productId`,
        component: lazy(() => import('@/views/products/ProductEdit')),
        authority: [DEV_ADMIN, STORES_ADMIN],
        meta: {
            header: 'Editar Producto',
            pageName: 'Productos',
            requiredPermission: 'update',
        },
    }
]

export default productRoutes
