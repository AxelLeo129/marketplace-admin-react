import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TableQueries } from '@/@types/common'
import { apiGetOrdersCompleted, apiGetOrdersInProgress, apiupdateOrderStatus } from '@/services/OrdersService'
import { apiAllStores } from '@/services/BannersService'

type GetOrdersResponse = {
    current_page: number
    items: any[]
    per_page: number
    total_items: number
    total_pages: number
}

type FilterQueries = {
    name: string
    store_id?: string
}

export type OrderListState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedOrder: string
    tableData: TableQueries
    filterData: FilterQueries
    orderList: any[],
    storeList: any[]
}

type GetOrdersRequest = TableQueries & { filterData?: FilterQueries }

export const SLICE_NAME = 'orderList';

const now = new Date();
const startDate = new Date(Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
    0, 0, 0, 0 
));

const endDate = new Date(Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
    23, 59, 59, 999
));

export const getOrdersInProgress = createAsyncThunk(
    SLICE_NAME + '/getOrdersInProgress',
    async (data: any) => {
        const response: any = await apiGetOrdersInProgress<
            GetOrdersResponse,
            GetOrdersRequest
        >(data)
        return response
    }
)

export const getOrdersCompleted = createAsyncThunk(
    SLICE_NAME + '/getOrdersCompleted',
    async (data: any) => {
        data.start_date = startDate.toISOString();
        data.end_date = endDate.toISOString();
        const response: any = await apiGetOrdersCompleted<
            GetOrdersResponse,
            GetOrdersRequest
        >(data)
        return response
    }
)

export const getStores = createAsyncThunk(
    SLICE_NAME + '/getStores',
    async () => {
        const response: any = await apiAllStores()
        return response
    }
)

export const updateOrderStatus = async <T, U extends Record<string, unknown>>(orderId: string, newStatus: string, rejectionReason?: string) => {
    const response = await apiupdateOrderStatus<T, U>(orderId, newStatus, rejectionReason)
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

const initialState: OrderListState = {
    loading: false,
    deleteConfirmation: false,
    selectedOrder: '',
    orderList: [],
    tableData: initialTableData,
    filterData: {
        name: '',
        store_id: localStorage.getItem('selected_store_id') || '',
    },
    storeList: [],
}

const orderListSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {
        updateOrderList: (state, action) => {
            state.orderList = action.payload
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
            .addCase(getOrdersInProgress.fulfilled, (state, action: any) => {
                state.orderList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getOrdersInProgress.pending, (state) => {
                state.loading = true
            })
            .addCase(getOrdersInProgress.rejected, (state) => {
                state.loading = false
            })
            .addCase(getOrdersCompleted.fulfilled, (state, action: any) => {
                const newOrders = action.payload.data.result.items;
                const existingIds = new Set(state.orderList.map(order => order._id));
                const filteredNewOrders = newOrders.filter((order: any) => !existingIds.has(order._id));
                state.orderList = [...state.orderList, ...filteredNewOrders];
                state.tableData.total += action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getStores.fulfilled, (state, action: any) => {
                state.storeList = action.payload.data.result.items
            });
    },
})

export const {
    updateOrderList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedOrder,
} = orderListSlice.actions

export default orderListSlice.reducer
