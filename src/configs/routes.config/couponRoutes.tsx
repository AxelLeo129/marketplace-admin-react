import { lazy } from 'react'
import type { Routes } from '@/@types/routes'
import { DEV_ADMIN } from '@/constants/roles.constant'

const couponRoutes: Routes = [
    {
        key: 'coupons',
        path: `/coupons`,
        component: lazy(() => import('@/views/coupons/CouponList')),
        authority: [DEV_ADMIN],
        meta: {
            pageName: 'Cupones',
            requiredPermission: 'read',
        },
    },
    {
        key: 'couponNew',
        path: `/coupons/coupon-new`,
        component: lazy(() => import('@/views/coupons/CouponNew')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Crear cupón',
            pageName: 'Cupones',
            requiredPermission: 'create',
        },
    },
    {
        key: 'couponEdit',
        path: `/coupons/coupon-edit/:couponId`,
        component: lazy(() => import('@/views/coupons/CouponEdit')),
        authority: [DEV_ADMIN],
        meta: {
            header: 'Editar cupón',
            pageName: 'Cupones',
            requiredPermission: 'update',
        },
    }
]

export default couponRoutes
