import get from "lodash/get";
import ApiService from "./ApiService";
import toUpper from "lodash/toUpper";

export async function apiGetRoles<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/roles?page=${data.pageIndex}&per_page=${data.pageSize}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiGetRol<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/roles/${data._id}`,
        method: 'get',
    });
}

export async function apiDeleteRol<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/roles/${data.id}`,
        method: 'delete',
    });
}

export async function apiPatchRol<T, U extends Record<string, unknown>>(_id: string, data: U) {
    return ApiService.fetchData({
        url: `/roles/${_id}`,
        method: 'patch',
        data
    });
}

export async function apiCreateRol<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData<T>({
        url: '/roles',
        method: 'post',
        data,
    })
}