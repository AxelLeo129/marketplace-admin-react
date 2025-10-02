import get from "lodash/get";
import ApiService from "./ApiService";
import toUpper from "lodash/toUpper";

export async function apiGetCatalogs<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/stores_catalogs?page=${data.pageIndex}&per_page=${data.pageSize}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiGetCatalogsByStore<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/store-catalogs/${data.store_id}?page=${data.pageIndex}&per_page=${data.pageSize || data.per_page}${data.query ? `&search=${data.query}` : ''}${get(data, 'sort.key') || '' ? `&sort_by=${get(data, 'sort.key')}` : ''}${get(data, 'sort.order') || '' ? `&sort_order=${toUpper(get(data, 'sort.order') as string)}` : ''}`,
        method: 'get',
    });
}

export async function apiGetCatalog<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/store-catalogs/${data.store_id}/${data._id}`,
        method: 'get',
    });
}

export async function apiDeleteCatalog<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData({
        url: `/store-catalogs/${data.store_id}/${data.id}`,
        method: 'delete',
    });
}

export async function apiPatchCatalog<T, U extends Record<string, unknown>>(_id: string, store_id: string, data: U) {
    return ApiService.fetchData({
        url: `/store-catalogs/${store_id}/${_id}`,
        method: 'patch',
        data
    });
}

export async function apiAssingProductsToCatalog<T, U extends Record<string, unknown>>(_id: string, store_id: string, data: any) {
    return ApiService.fetchData({
        url: `/store-catalogs/${store_id}/${_id}/assign`,
        method: 'patch',
        data
    });
}

export async function apiUnassignProductsFromCatalog<T, U extends Record<string, unknown>>(_id: string, store_id: string, data: any) {
    return ApiService.fetchData({
        url: `/store-catalogs/${store_id}/${_id}/unassign`,
        method: 'patch',
        data
    });
}

export async function apiAssingCatalog<T, U extends Record<string, unknown>>(storeId: string, data: U) {
    return ApiService.fetchData<T>({
        url: `/store-catalogs/${storeId}`,
        method: 'post',
        data,
    })
}
