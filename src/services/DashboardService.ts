import ApiService from './ApiService'

export type PeriodStats = {
    orders_by_status: Record<string, number>
    orders_count: number
    sales_total: number
    completed_count: number
    avg_ticket: number
}

export type PendingOrder = {
    _id: string
    order_number: number
    total: number
    order_type: 'pickup' | 'delivery'
    customer_name: string
    store_name: string
    created_at: string
}

export type LatestRating = {
    _id: string
    rating: number
    comment: string | null
    customer_name: string
    store_name: string
    created_at: string
}

export type SystemSummary = {
    new_users_week: number
    stores_enabled: number
    stores_disabled: number
    active_coupons: { _id: string; code: string; max_uses: number | null; end_date: string }[]
}

export type DashboardSummary = {
    today: PeriodStats
    week: PeriodStats
    pending_orders: PendingOrder[]
    ratings: { average: number; count: number; latest: LatestRating[] }
    stores: { _id: string; name: string }[]
    /** Solo llega para dev-admin */
    system?: SystemSummary
}

/** Resumen del panel de inicio; sin storeId usa todas las tiendas del usuario */
export async function apiGetDashboardSummary(storeId?: string) {
    return ApiService.fetchData<{ result: DashboardSummary }>({
        url: `/dashboard/summary${storeId ? `?store_id=${storeId}` : ''}`,
        method: 'get',
    })
}
