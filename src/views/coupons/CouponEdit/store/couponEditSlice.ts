import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
    apiGetCoupon,
    apiPatchCoupon,
    apiDeleteCoupon,
} from '@/services/CouponsService'
import { Coupon } from '../../store'

type CouponData = Coupon

export type CouponEditState = {
    loading: boolean
    couponData: CouponData
}

type GetCouponResponse = CouponData

export const SLICE_NAME = 'couponEdit'

export const getCoupon = createAsyncThunk(
    SLICE_NAME + '/getCoupon',
    async (data: { _id: string }) => {
        const response = await apiGetCoupon<
            GetCouponResponse,
            { _id: string }
        >(data)
        return response
    }
)

export const updateCoupon = async <T, U extends Record<string, unknown>>(
    _id: string, data: U
) => {
    const response = await apiPatchCoupon<T, U>(_id, data)
    return response.data
}

export const deleteCoupon = async <T, U extends Record<string, unknown>>(
    data: U
) => {
    const response = await apiDeleteCoupon<T, U>(data)
    return response.data
}

const initialState: CouponEditState = {
    loading: true,
    couponData: {},
}

const couponEditSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getCoupon.fulfilled, (state, action: any) => {
                state.couponData = action.payload.data.result
                state.loading = false
            })
            .addCase(getCoupon.pending, (state) => {
                state.loading = true
            })
    },
})

export default couponEditSlice.reducer
