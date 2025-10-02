import { lazy } from 'react'
import type { Routes } from '@/@types/routes'
import { DEV_ADMIN } from '@/constants/roles.constant'

const bannerRoutes: Routes = [
    {
        key: 'banners',
        path: `/banners`,
        component: lazy(() => import('@/views/banners/BannerList')),
        authority: [DEV_ADMIN],
        meta: {
            pageName: 'Banners',
            requiredPermission: 'read',
        },
    },
    {
        key: 'bannerNew',
        path: `/banners/banner-new`,
        component: lazy(() => import('@/views/banners/BannerNew')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Crear Banners',
            pageName: 'Banners',
            requiredPermission: 'create',
        },
    },
    {
        key: 'bannerEdit',
        path: `/banners/banner-edit/:bannerId`,
        component: lazy(() => import('@/views/banners/BannerEdit')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Editar banner',
            pageName: 'Banners',
            requiredPermission: 'update',
        },
    }
]

export default bannerRoutes
