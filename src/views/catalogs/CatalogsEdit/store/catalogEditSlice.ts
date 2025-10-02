import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
    apiGetCatalog,
    apiPatchCatalog,
    apiDeleteCatalog,
    apiAssingProductsToCatalog,
    apiUnassignProductsFromCatalog,
} from '@/services/CatalogsService'
import { Availability } from '../../store/catalogsListSlice'
import has from 'lodash/has'
import omit from 'lodash/omit'

type CatalogData = {
    _id?: string
    name?: string
    store_id?: string
    availability?: Availability[]
    enabled?: boolean
    products?: any[]
}

export type CatalogEditState = {
    loading: boolean
    catalogData: CatalogData
}

type GetCatalogResponse = CatalogData

export const SLICE_NAME = 'catalogEdit'

export const getCatalog = createAsyncThunk(
    SLICE_NAME + '/getCatalogs',
    async (data: Record<string, any>) => {
        const response = await apiGetCatalog(data)
        return response
    }
)

export const updateCatalog = async <T, U extends Record<string, unknown>>(
    _id: string, store_id: string, data: U
) => {
    let updated = false;
    const hasProducts = has(data, 'products');
    if (hasProducts) {
        try {
            const { products } = data;
            await apiAssingProductsToCatalog<T, U>(_id, store_id, { products });
            updated = true;
        } catch (error) {
            console.error('Error al asignar productos:', error);
        }
    }
    try {
        const patchData = hasProducts ? (omit(data, 'products') as U) : data;
        await apiPatchCatalog<T, U>(_id, store_id, patchData);
        updated = true;
    } catch (error) {
        console.error('Error al actualizar catalogo:', error);
    }
    //const response = await apiPatchCatalog<T, U>(_id, store_id, data)
    return updated
}

export const unassignProductsFromCatalog = async <T, U extends Record<string, unknown>>(
    _id: string, store_id: string, data: U
) => {
    const response = await apiUnassignProductsFromCatalog<T, U>(_id, store_id, data)
    return response.data
}

export const deleteCatalog = async <T, U extends Record<string, unknown>>(
    data: U
) => {
    const response = await apiDeleteCatalog<T, U>(data)
    return response.data
}

const initialState: CatalogEditState = {
    loading: true,
    catalogData: {},
}

const catalogEditSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getCatalog.fulfilled, (state, action: any) => {
                state.catalogData = action.payload.data.result
                state.loading = false
            })
            .addCase(getCatalog.pending, (state) => {
                state.loading = true
            })
    },
})

export default catalogEditSlice.reducer
