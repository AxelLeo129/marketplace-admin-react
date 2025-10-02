import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
    apiGetStore,
    apiPatchStore,
    apiDeleteStore,
} from '@/services/StoresService'
import { apiGetCatalogsByStore } from '@/services/CatalogsService'
import { apiGetCategoriesByStore } from '@/services/CategoriesService'

type StoreData = {
    _id?: string
    name?: string
    address?: string
    latitude?: number
    longitude?: number
    image?: string
    _deleted?: boolean
    enabled?: boolean
    rating?: number
    delivery_time_minutes?: number
    average_price_per_person?: number
}

export type StoreEditState = {
    loading: boolean
    storeData: StoreData
    catalogs: any,
    categories: any,
}

type GetStoreResponse = StoreData

export const SLICE_NAME = 'storeEdit'

export const getStore = createAsyncThunk(
    SLICE_NAME + '/getStores',
    async (data: { _id: string }) => {
        const response = await apiGetStore<
            GetStoreResponse,
            { _id: string }
        >(data)
        return response
    }
)

export const getCatalogsByStore = createAsyncThunk(
    SLICE_NAME + '/getCatalogsByStore',
    async (data: any) => {
        const response: any = await apiGetCatalogsByStore<
            GetStoreResponse,
            any
        >(data)
        return response
    }
)

export const getCategoriesByStore = createAsyncThunk(
    SLICE_NAME + '/getCategoriesByStore',
    async (data: any) => {
        const response: any = await apiGetCategoriesByStore<
            GetStoreResponse,
            any
        >(data)
        return response
    }
)

export const updateStore = async <T, U extends Record<string, unknown>>(
    _id: string, data: U
) => {
    const response = await apiPatchStore<T, U>(_id, data)
    return response.data
}

export const deleteStore = async <T, U extends Record<string, unknown>>(
    data: U
) => {
    const response = await apiDeleteStore<T, U>(data)
    return response.data
}

const initialState: StoreEditState = {
    loading: true,
    storeData: {},
    catalogs: [],
    categories: [],
}

const storeEditSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getStore.fulfilled, (state, action: any) => {
                state.storeData = action.payload.data.result
                action.payload.data.result.location && (state.storeData.longitude = action.payload.data.result.location.coordinates[0])
                action.payload.data.result.location && (state.storeData.latitude = action.payload.data.result.location.coordinates[1])
                state.loading = false
            })
            .addCase(getStore.pending, (state) => {
                state.loading = true
                state.storeData = {}
            })
            .addCase(getCatalogsByStore.fulfilled, (state, action: any) => {
                state.catalogs = action.payload.data.result
                state.loading = false
            })
            .addCase(getCategoriesByStore.fulfilled, (state, action: any) => {
                state.categories = action.payload.data.result
                state.loading = false
            })
    },
})

export default storeEditSlice.reducer
