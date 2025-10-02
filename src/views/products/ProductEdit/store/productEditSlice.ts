import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
    apiGetProduct,
    apiPatchProduct,
    apiDeleteProduct,
    apiAssignCategoryToProduct,
    apiUnassignCategoryToProduct,
} from '@/services/ProductsService'
import { Product } from '../../store/productsListSlice'
import has from 'lodash/has'
import omit from 'lodash/omit'
import get from 'lodash/get'
import isEmpty from 'lodash/isEmpty'

type ProductData = Product

export type ProductEditState = {
    loading: boolean
    productData: ProductData
    catalogs: any
}

type GetProductResponse = ProductData

export const SLICE_NAME = 'productEdit'

export const getProduct = createAsyncThunk(
    SLICE_NAME + '/getProducts',
    async (data: { _id: string }) => {
        const response = await apiGetProduct<
            GetProductResponse,
            { _id: string }
        >(data)
        return response
    }
)

export const updateProduct = async <T, U extends Record<string, unknown>>(
    _id: string, data: U
) => {
    let updated = false;
    const hasCategory = has(data, 'category_id');
    const hasCurrentCategoryId =  !isEmpty(get(data, 'current_category_id')) && has(data, 'current_category_id');
    if (hasCurrentCategoryId) {
        try {
            const { current_category_id }: any = data;
            await apiUnassignCategoryToProduct<T, U>(current_category_id, { products: [_id] });
            updated = true;
        } catch (error) {
            console.error('Error al asignar productos:', error);
        }
    }
    if (hasCategory) {
        try {
            const { category_id }: any = data;
            await apiAssignCategoryToProduct<T, U>(category_id, { products: [_id] });
            updated = true;
        } catch (error) {
            console.error('Error al asignar productos:', error);
        }
    }
    try {
        const patchData: any = omit(data, 'category_id', 'current_category_id');
        await apiPatchProduct<T, U>(_id, patchData)
        updated = true;
    } catch (error) {
        console.error('Error al actualizar categoría:', error);
    }
    return updated
}

export const deleteProduct = async <T, U extends Record<string, unknown>>(
    data: U
) => {
    const response = await apiDeleteProduct<T, U>(data)
    return response.data
}

const initialState: ProductEditState = {
    loading: true,
    productData: {},
    catalogs: [],
}

const productEditSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getProduct.fulfilled, (state, action: any) => {
                state.productData = action.payload.data.result
                state.loading = false
            })
            .addCase(getProduct.pending, (state) => {
                state.loading = true
                state.productData = {}
            })
    },
})

export default productEditSlice.reducer
