import get from "lodash/get";
import ApiService from "./ApiService";
import toUpper from "lodash/toUpper";

export async function apiGetBanners<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/banners?page=${data.pageIndex}&per_page=${data.pageSize}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiAllStores<T, U extends Record<string, unknown>>() {
    return ApiService.fetchData({
        url: `/stores?`,
        method: 'get',
    });
}

export async function apiGetBanner<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/banners/${data._id}`,
        method: 'get',
    });
}

export async function apiDeleteBanner<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/banners/${data.id}`,
        method: 'delete',
    });
}

export async function apiPatchBanner<T, U extends Record<string, unknown>>(_id: string, data: U) {
    return ApiService.fetchData({
        url: `/banners/${_id}`,
        method: 'patch',
        data
    });
}

export async function apiCreateBanner<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData<T>({
        url: '/banners',
        method: 'post',
        data,
    })
}