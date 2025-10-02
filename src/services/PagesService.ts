import get from "lodash/get";
import ApiService from "./ApiService";
import toUpper from "lodash/toUpper";

export async function apiGetPages<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/pages?page=${data.pageIndex}&per_page=${data.pageSize}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiGetAllPages<T, U extends Record<string, unknown>>() {
    return ApiService.fetchData({
        url: `/pages/all`,
        method: 'get',
    });
}

export async function apiGetPage<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/pages/${data._id}`,
        method: 'get',
    });
}

export async function apiDeletePage<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/pages/${data.id}`,
        method: 'delete',
    });
}

export async function apiPatchPage<T, U extends Record<string, unknown>>(_id: string, data: U) {
    return ApiService.fetchData({
        url: `/pages/${_id}`,
        method: 'patch',
        data
    });
}

export async function apiCreatePage<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData<T>({
        url: '/pages',
        method: 'post',
        data,
    })
}