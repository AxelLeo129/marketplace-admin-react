import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { TableQueries } from '@/@types/common'
import { apiGetOrdersRatings } from "@/services/OrdersService";
import { apiGetStores } from "@/services/StoresService";

export const SLICE_NAME = 'orderRatingsList';

type FilterQueries = {
    store_id: string
    rating_min: number | ''
    rating_max: number | ''
}

export type OrderRatingsState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedOrder: string
    tableData: TableQueries
    filterData: FilterQueries
    orderRatingList: any[],
    storeList: any[],
    customers: any[]
}

export const getOrdersRatings = createAsyncThunk(
    SLICE_NAME + '/getOrdersRatings',
    async (data: any) => {
        const response: any = await apiGetOrdersRatings(data)
        return response
    }
)

export const getStores = createAsyncThunk(
    SLICE_NAME + '/getStores',
    async () => {
        const response: any = await apiGetStores({ pageIndex: 1, pageSize: 1000, query: '' })
        return response
    }
)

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

const initialState: OrderRatingsState = {
    loading: false,
    deleteConfirmation: false,
    selectedOrder: '',
    orderRatingList: [],
    storeList: [],
    tableData: initialTableData,
    filterData: {
        store_id: '',
        rating_min: '',
        rating_max: '',
    },
    customers: [],
}

const orderRatingsListSlice = createSlice({
    name: "orderRatingsList",
    initialState,
    reducers: {
        updateOrderList: (state, action) => {
            state.orderRatingList = action.payload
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
        setSelectedOrder: (state, action) => {
            state.selectedOrder = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getOrdersRatings.fulfilled, (state, action: any) => {
                state.orderRatingList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getOrdersRatings.pending, (state) => {
                state.loading = true
            }).addCase(getOrdersRatings.rejected, (state) => {
                state.loading = false
            })
            .addCase(getStores.fulfilled, (state, action: any) => {
                state.storeList = action.payload.data.result.items
                state.loading = false
            })
    },
});

export const {
    updateOrderList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedOrder,
} = orderRatingsListSlice.actions

export default orderRatingsListSlice.reducer