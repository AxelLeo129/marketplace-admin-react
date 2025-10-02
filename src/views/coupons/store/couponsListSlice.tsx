import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TableQueries } from '@/@types/common'
import { apiDeleteCoupon, apiGetCoupons } from '@/services/CouponsService'



export type Coupon = {
    id?: string
    type?: string
    value?: number
    max_discount?: number
    start_date?: string
    end_date?: string
    max_uses?: number
    multiple_uses_per_user?: boolean
    min_order_value?: number
    scope?: string
    code?: string
    enabled?: boolean
}

type GetCouponsResponse = {
    current_page: number
    items: Coupon[]
    per_page: number
    total_items: number
    total_pages: number
}

type FilterQueries = {
    scope: string
    code: string
}

export type CouponListState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedCoupon: string
    tableData: TableQueries
    filterData: FilterQueries
    couponList: Coupon[]
}

type GetCouponsRequest = TableQueries & { filterData?: FilterQueries }

export const SLICE_NAME = 'couponList'

export const getCoupons = createAsyncThunk(
    SLICE_NAME + '/getCoupons',
    async (data: GetCouponsRequest) => {
        const response: any = await apiGetCoupons<
            GetCouponsResponse,
            GetCouponsRequest
        >(data)
        return response
    }
)

export const deleteCoupon = async (data: { id: string | string[] }) => {
    const response = await apiDeleteCoupon<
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

const initialState: CouponListState = {
    loading: false,
    deleteConfirmation: false,
    selectedCoupon: '',
    couponList: [],
    tableData: initialTableData,
    filterData: {
        scope: '',
        code: '',
    },
}

const couponListSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {
        updateCouponList: (state, action) => {
            state.couponList = action.payload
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
        setSelectedCoupon: (state, action) => {
            state.selectedCoupon = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCoupons.fulfilled, (state, action: any) => {
                state.couponList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getCoupons.pending, (state) => {
                state.loading = true
            }).addCase(getCoupons.rejected, (state) => {
                state.loading = false
            });
    },
})

export const {
    updateCouponList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedCoupon,
} = couponListSlice.actions

export default couponListSlice.reducer
