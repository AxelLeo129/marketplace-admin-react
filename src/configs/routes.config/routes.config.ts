import { lazy } from 'react'
import authRoute from './authRoute'
import type { Routes } from '@/@types/routes'
import userRoutes from './userRoutes'
import rolRoutes from './rolRoutes'
import pageRoutes from './pageRoutes'
import storeRoutes from './storeRoute'
import { CUSTOMER, DEV_ADMIN, STORES_ADMIN } from '@/constants/roles.constant'
import bannerRoutes from './bannersRoutes'
import productRoutes from './productRoute'
import couponRoutes from './couponRoutes'
import orderRoutes from './orderRoutes'
import categoriesRoutes from './categoriesRoutes'

export const publicRoutes: Routes = [...authRoute]

export const protectedRoutes = [
    {
        key: 'home',
        path: '/home',
        component: lazy(() => import('@/views/dashboard/Dashboard')),
        authority: [DEV_ADMIN, CUSTOMER, STORES_ADMIN],
        // Es la entrada después del login: todos los roles llegan aquí
        meta: { allUsers: true },
    },
    ...userRoutes,
    ...rolRoutes,
    ...pageRoutes,
    ...storeRoutes,
    ...bannerRoutes,
    ...categoriesRoutes,
    ...productRoutes,
    ...couponRoutes,
    ...orderRoutes
]