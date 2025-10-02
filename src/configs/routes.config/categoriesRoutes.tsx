import { lazy } from 'react'
import type { Routes } from '@/@types/routes'
import { DEV_ADMIN } from '@/constants/roles.constant'

const categoriesRoutes: Routes = [
    {
        key: 'categories',
        path: `/categories`,
        component: lazy(() => import('@/views/categories/CategoryList')),
        authority: [DEV_ADMIN],
        meta: {
            pageName: 'Categorías',
            requiredPermission: 'read',
        },
    },
    {
        key: 'categoryNew',
        path: `/categories/category-new`,
        component: lazy(() => import('@/views/categories/CategoryNew')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Crear Categoría',
            pageName: 'Categorías',
            requiredPermission: 'create',
        },
    },
    {
        key: 'categoryEdit',
        path: `/categories/category-edit/:categoryId`,
        component: lazy(() => import('@/views/categories/CategoryEdit')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Editar Categoría',
            pageName: 'Categorías',
            requiredPermission: 'update',
        },
    }
]

export default categoriesRoutes
