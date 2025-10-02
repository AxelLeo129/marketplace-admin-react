import { lazy } from 'react'
import type { Routes } from '@/@types/routes'
import { DEV_ADMIN } from '@/constants/roles.constant'

const catalogRoutes: Routes = [
    {
        key: 'catalogs',
        path: `/catalogs`,
        component: lazy(() => import('@/views/catalogs/CatalogsList')),
        authority: [DEV_ADMIN],
    },
    {
        key: 'catalogNew',
        path: `/catalogs/catalog-new`,
        component: lazy(() => import('@/views/catalogs/CatalogsNew')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Crear catálogo',
        },
    },
    {
        key: 'catalogEdit',
        path: `/catalogs/catalog-edit/:catalogId`,
        component: lazy(() => import('@/views/catalogs/CatalogsEdit')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Editar Catálogo',
        },
    }
]

export default catalogRoutes
