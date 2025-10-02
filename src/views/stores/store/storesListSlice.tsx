import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TableQueries } from '@/@types/common'
import { apiDeleteStore, apiGetStores } from '@/services/StoresService'
import { apiGetProducts } from '@/services/ProductsService'

export type Store = {
    id: string
    name: string
    image_url: string
    enabled: boolean
    rating: number
}

type GetStoresResponse = {
    current_page: number
    items: Store[]
    per_page: number
    total_items: number
    total_pages: number
}

type FilterQueries = {
    name: string
}

export type StoreListState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedStore: string
    tableData: TableQueries
    filterData: FilterQueries
    storeList: Store[]
    products?: any[]
}

type GetStoresRequest = TableQueries & { filterData?: FilterQueries }

export const SLICE_NAME = 'storeList'

export const getStores = createAsyncThunk(
    SLICE_NAME + '/getStores',
    async (data: GetStoresRequest) => {
        const response: any = await apiGetStores<
            GetStoresResponse,
            GetStoresRequest
        >(data)
        return response
    }
)

export const getProducts = createAsyncThunk(
    SLICE_NAME + '/getProducts',
    async (data: any) => {
        const response: any = await apiGetProducts(data)
        return response
    }
)

export const deleteStore = async (data: { id: string | string[] }) => {
    const response = await apiDeleteStore<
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

const initialState: StoreListState = {
    loading: false,
    deleteConfirmation: false,
    selectedStore: '',
    storeList: [],
    tableData: initialTableData,
    filterData: {
        name: '',
    },
}

const storeListSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {
        updateStoreList: (state, action) => {
            state.storeList = action.payload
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
        setSelectedStore: (state, action) => {
            state.selectedStore = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getStores.fulfilled, (state, action: any) => {
                state.storeList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getStores.pending, (state) => {
                state.loading = true
            })
            .addCase(getStores.rejected, (state) => {
                state.loading = false
            })
            .addCase(getProducts.fulfilled, (state, action: any) => {
                state.products = action.payload.data.result.items
                state.loading = false
            });
    },
})

export const {
    updateStoreList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedStore,
} = storeListSlice.actions

export default storeListSlice.reducer
