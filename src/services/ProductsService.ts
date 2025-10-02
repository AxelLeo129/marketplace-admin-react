import get from "lodash/get";
import ApiService from "./ApiService";
import toUpper from "lodash/toUpper";

export async function apiGetProducts<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/products?${data.pageIndex ? `page=${data.pageIndex}` : ''}${data.pageSize ? `&per_page=${data.pageSize}` : ''}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiCreateProduct<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData<T>({
        url: '/products',
        method: 'post',
        data,
    })
}

export async function apiGetProduct<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/products/${data._id}`,
        method: 'get',
    });
}

export async function apiPatchProduct<T, U extends Record<string, unknown>>(_id: string, data: U) {
    return ApiService.fetchData({
        url: `/products/${_id}`,
        method: 'patch',
        data
    });
}

export async function apiDeleteProduct<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/products/${data.id}`,
        method: 'delete',
    });
}

export async function apiAllCategories<T, U extends Record<string, unknown>>() {
    return ApiService.fetchData({
        url: `/store-categories`,
        method: 'get',
    });
}

export async function apiAssignCategoryToProduct<T, U extends Record<string, unknown>>(category_id: string, data: any) {
    return ApiService.fetchData({
        url: `/store-categories/${category_id}/assign`,
        method: 'patch',
        data
    });
}

export async function apiUnassignCategoryToProduct<T, U extends Record<string, unknown>>(category_id: string, data: any) {
    return ApiService.fetchData({
        url: `/store-categories/${category_id}/unassign`,
        method: 'patch',
        data
    });
}