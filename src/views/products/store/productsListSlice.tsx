import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TableQueries } from '@/@types/common'
import { apiDeleteProduct, apiGetProducts, apiAllCategories } from '@/services/ProductsService'

export type Product = {
    id?: string
    name?: string
    description?: string
    enabled?: boolean
    thumbnail?: string
    price?: number
    has_offer?: boolean
    sale_price?: number
    is_new?: boolean
    sides?: Record<string, unknown>[]
}

type GetProductsResponse = {
    current_page: number
    items: Product[]
    per_page: number
    total_items: number
    total_pages: number
}

type FilterQueries = {
    name: string
}

export type ProductListState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedProduct: string
    tableData: TableQueries
    filterData: FilterQueries
    productList: Product[]
    categoryList: []
}

type GetProductsRequest = TableQueries & { filterData?: FilterQueries }

export const SLICE_NAME = 'productList'

export const getProducts = createAsyncThunk(
    SLICE_NAME + '/getProducts',
    async (data: GetProductsRequest) => {
        const response: any = await apiGetProducts<
            GetProductsResponse,
            GetProductsRequest
        >(data)
        return response
    }
)

export const getCategories = createAsyncThunk(
    SLICE_NAME + '/getCategories',
    async () => {
        const response: any = await apiAllCategories()
        return response
    }
)

export const deleteProduct = async (data: { id: string | string[] }) => {
    const response = await apiDeleteProduct<
        boolean,
        { id: string | string[] }
    >(data)
    return response.data
}

export const initialTableData: TableQueries = {
    total: 0,
    pageIndex: 1,
    pageSize: 10,
    query: '',
    sort: {
        order: '',
        key: '',
    },
}

const initialState: ProductListState = {
    loading: false,
    deleteConfirmation: false,
    selectedProduct: '',
    productList: [],
    tableData: initialTableData,
    filterData: {
        name: '',
    },
    categoryList: [],
}

const productListSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {
        updateProductList: (state, action) => {
            state.productList = action.payload
        },
        setTableData: (state, action) => {
            state.tableData = action.payload
        },
        setFilterData: (state, action) => {
            state.filterData = action.payload
        },
        toggleDeleteConfirmation: (state, action) => {
            state.deleteConfirmation = action.payload
        },
        setSelectedProduct: (state, action) => {
            state.selectedProduct = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getProducts.fulfilled, (state, action: any) => {
                state.productList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getProducts.pending, (state) => {
                state.loading = true
            })
            .addCase(getProducts.rejected, (state) => {
                state.loading = false
            })
            .addCase(getCategories.fulfilled, (state, action: any) => {
                state.categoryList = action.payload.data.result.items || []
            });
    },
})

export const {
    updateProductList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedProduct,
} = productListSlice.actions

export default productListSlice.reducer
