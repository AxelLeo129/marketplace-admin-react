import ApiService from "./ApiService";

export async function apiSubscribeToken<T, U extends Record<string, unknown>>(data: U) {
    return ApiService.fetchData<T>({
        url: '/subscribe',
        method: 'post',
        data,
    })
}

// export async function apiUnsubscribeToken<T, U extends Record<string, unknown>>(data: U) {
//     return ApiService.fetchData({
//         url: `/unsubscribe/${data.token_id}`,
//         method: 'delete',
//     });
// }