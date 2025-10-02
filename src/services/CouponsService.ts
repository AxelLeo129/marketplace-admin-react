import { get, toUpper } from "lodash";
import ApiService from "./ApiService";

export async function apiGetCoupons<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/coupons?page=${data.pageIndex}&per_page=${data.pageSize}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiGetActiveCoupons<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/coupons/active`,
        method: 'get',
    });
}

export async function apiGetCoupon<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/coupons/${data._id}`,
        method: 'get',
    });
}

export async function apiDeleteCoupon<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/coupons/${data.id}`,
        method: 'delete',
    });
}

export async function apiPatchCoupon<T, U extends Record<string, unknown>>(_id: string, data: U) {
    return ApiService.fetchData({
        url: `/coupons/${_id}`,
        method: 'patch',
        data
    });
}

export async function apiCreateCoupon<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData<T>({
        url: '/coupons',
        method: 'post',
        data,
    })
}