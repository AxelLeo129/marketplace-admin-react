import get from "lodash/get";
import ApiService from "./ApiService";
import toUpper from "lodash/toUpper";

export async function apiGetCategories<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/store-categories?page=${data.pageIndex}&per_page=${data.pageSize}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiGetCategoriesByStore<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/store-categories/${data.store_id}?page=${data.pageIndex}&per_page=${data.pageSize || data.per_page}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiAssingCategory<T, U extends Record<string, unknown>>(storeId: string, data: U) {
    return ApiService.fetchData<T>({
        url: `/store-categories/${storeId}`,
        method: 'post',
        data,
    })
}

export async function apiGetCategory<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/store-categories/${data._id}`,
        method: 'get',
    });
}

export async function apiDeleteCategory<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/store-categories/${data.id}`,
        method: 'delete',
    });
}

export async function apiPatchCategory<T, U extends Record<string, unknown>>(_id: string, store_id: string, data: U) {
    return ApiService.fetchData({
        url: `/store-categories/${_id}`,
        method: 'patch',
        data
    });
}

export async function apiAssignProductsToCategory<T, U extends Record<string, unknown>>(_id: string, store_id: string, data: any) {
    return ApiService.fetchData({
        url: `/store-categories/${store_id}/${_id}/assign`,
        method: 'patch',
        data
    });
}

export async function apiCreateCategory<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData<T>({
        url: '/store-categories',
        method: 'post',
        data,
    })
}