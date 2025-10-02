import { lazy } from 'react'
import type { Routes } from '@/@types/routes'
import { DEV_ADMIN, STORE_ADMIN, STORES_ADMIN } from '@/constants/roles.constant'

const orderRoutes: Routes = [
    {
        key: 'orders',
        path: `/orders`,
        component: lazy(() => import('@/views/orders/OrderList')),
        authority: [DEV_ADMIN, STORES_ADMIN, STORE_ADMIN],
        meta: {
            pageName: 'Orders',
            requiredPermission: 'read',
        },
    },
    {
        key: 'orderHistory',
        path: `/order-history`,
        component: lazy(() => import('@/views/orders/order-history/OrderHistory')),
        authority: [DEV_ADMIN, STORES_ADMIN, STORE_ADMIN],
        meta: {
            pageName: 'OrderHistory',
            requiredPermission: 'read',
        },
    },
    {
        key: 'orderRatings',
        path: `/order-ratings`,
        component: lazy(() => import('@/views/orders/order-ratings/OrderRatings')),
        authority: [DEV_ADMIN, STORES_ADMIN, STORE_ADMIN],
        meta: {
            pageName: 'OrderRatings',
            requiredPermission: 'read',
        },
    },
    {
        key: 'orderDetail',
        path: `/order/detail/:orderId`,
        component: lazy(() => import('@/views/orders/order-detail/OrderDetail')),
        authority: [DEV_ADMIN, STORES_ADMIN, STORE_ADMIN],
        meta: {
            pageName: 'OrderDetail',
            requiredPermission: 'read',
        },
    }
]

export default orderRoutes
