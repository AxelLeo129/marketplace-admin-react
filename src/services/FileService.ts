import ApiService from "./ApiService";

export async function uploadImages<T>(formData: any) {
    return ApiService.fetchData<T>({
        url: '/images',
        method: 'post',
        data: formData,
        headers: {
            'Content-Type': 'multipart/form-data',
        }
    });
}
