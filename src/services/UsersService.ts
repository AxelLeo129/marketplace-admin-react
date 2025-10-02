import { get, toUpper } from "lodash";
import ApiService from "./ApiService";

export async function apiGetUsers<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/users?page=${data.pageIndex}&per_page=${data.pageSize}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiGetStores<T, U extends Record<string, unknown>>() {
    return ApiService.fetchData({
        url: `/stores`,
        method: 'get',
    });
}

export async function apiGetUserMyProfile<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/users/my-profile`,
        method: 'get',
        headers: {
            'Authorization': 'Bearer ' + data.access_token
          }
    });
}

export async function apiGetUser<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/users/${data._id}`,
        method: 'get',
    });
}

export async function apiDeleteUser<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/users/${data.id}`,
        method: 'delete',
    });
}

export async function apiPatchUser<T, U extends Record<string, unknown>>(_id: string, data: U) {
    return ApiService.fetchData({
        url: `/users/${_id}`,
        method: 'patch',
        data
    });
}

export async function apiCreateUser<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData<T>({
        url: '/users',
        method: 'post',
        data,
    })
}