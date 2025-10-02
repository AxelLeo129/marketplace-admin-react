import get from "lodash/get";
import ApiService from "./ApiService";
import toUpper from "lodash/toUpper";

export async function apiGetStores<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/stores?page=${data.pageIndex}&per_page=${data.pageSize}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiGetStore<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/stores/${data._id}`,
        method: 'get',
    });
}

export async function apiDeleteStore<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/stores/${data.id}`,
        method: 'delete',
    });
}

export async function apiPatchStore<T, U extends Record<string, unknown>>(_id: string, data: U) {
    return ApiService.fetchData({
        url: `/stores/${_id}`,
        method: 'patch',
        data
    });
}

export async function apiCreateStore<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData<T>({
        url: '/stores',
        method: 'post',
        data,
    })
}