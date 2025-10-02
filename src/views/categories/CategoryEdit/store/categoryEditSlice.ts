import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
    apiGetCategory,
    apiPatchCategory,
    apiDeleteCategory,
    apiAssignProductsToCategory,
} from '@/services/CategoriesService'
import has from 'lodash/has'
import omit from 'lodash/omit'

type Categoryata = {
    _id?: string
    name?: string
    _deleted?: boolean
}

export type CategoryEditState = {
    loading: boolean
    categoryData: Categoryata
}

type GetCategoryResponse = Categoryata

export const SLICE_NAME = 'categoryEdit'

export const getCategory = createAsyncThunk(
    SLICE_NAME + '/getCategories',
    async (data: Record<string, any>) => {
        const response = await apiGetCategory(data)
        return response
    }
)

export const updateCategory = async <T, U extends Record<string, unknown>>(
    _id: string, store_id: string, data: U
) => {
    let updated = false;
    // const hasProducts = has(data, 'products');
    // if (hasProducts) {
    //     try {
    //         const { products } = data;
    //         await apiAssignProductsToCategory<T, U>(_id, store_id, { products });
    //         updated = true;
    //     } catch (error) {
    //         console.error('Error al asignar productos:', error);
    //     }
    // }

    try {
        const patchData = data;
        await apiPatchCategory<T, U>(_id, store_id, patchData);
        updated = true;
    } catch (error) {
        console.error('Error al actualizar categoría:', error);
    }
    return updated
}

export const deleteCategory = async <T, U extends Record<string, unknown>>(
    data: U
) => {
    const response = await apiDeleteCategory<T, U>(data)
    return response.data
}

const initialState: CategoryEditState = {
    loading: true,
    categoryData: {},
}

const categoryEditSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getCategory.fulfilled, (state, action: any) => {
                state.categoryData = action.payload.data.result
                state.loading = false
            })
            .addCase(getCategory.pending, (state) => {
                state.loading = true
            })
    },
})

export default categoryEditSlice.reducer
