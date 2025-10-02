import get from "lodash/get";
import ApiService from "./ApiService";
import toUpper from "lodash/toUpper";

export async function apiGetOrdersInProgress<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/orders/in-progress/${data.store_id}?page=${data.pageIndex}&per_page=${data.pageSize}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiGetOrdersCompleted<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/orders/store-history/${data.store_id}?page=${data.pageIndex}&per_page=${data.pageSize}&start_date=${data.start_date}&end_date=${data.end_date}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiupdateOrderStatus<T, U extends Record<string, unknown>>(orderId: string, newStatus: string, rejectionReason?: string) {
    return ApiService.fetchData({
        url: `/orders/${orderId}`,
        method: 'patch',
        data: { status: newStatus, ...(rejectionReason ? { rejection_reason: rejectionReason } : {}) },
    });
}

export async function apiGetOrderById<T>(orderId: string) {
    return ApiService.fetchData<T>({
        url: `/orders/${orderId}`,
        method: 'get',
    });
}

export async function apiGetOrdersRatings<T, U extends Record<string, unknown>>(data: U) {
    const { pageIndex, pageSize, sort, query, filterData } = data as any;
    let url = `/rating?page=${pageIndex}&per_page=${pageSize}`;

    if (query) {
        url += `&search=${query}`;
    }
    if (get(sort, 'key')) {
        url += `&sort_by=${get(sort, 'key')}`;
    }
    if (get(sort, 'order')) {
        url += `&sort_order=${toUpper(get(sort, 'order') as string)}`;
    }
    if (filterData.store_id) {
        url += `&store_id=${filterData.store_id}`;
    }
    if (filterData.rating_min) {
        url += `&rating_min=${filterData.rating_min}`;
    }
    if (filterData.rating_max) {
        url += `&rating_max=${filterData.rating_max}`;
    }

    return ApiService.fetchData({
        url,
        method: 'get',
    });
}