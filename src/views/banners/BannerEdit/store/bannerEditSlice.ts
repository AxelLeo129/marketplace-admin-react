import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
    apiGetBanner,
    apiPatchBanner,
    apiDeleteBanner,
} from '@/services/BannersService'
import { Banner } from '../../store'

type BannerData = Banner

export type BannerEditState = {
    loading: boolean
    bannerData: BannerData
}

type GetBannerResponse = BannerData

export const SLICE_NAME = 'bannerEdit'

export const getBanner = createAsyncThunk(
    SLICE_NAME + '/getBanners',
    async (data: { _id: string }) => {
        const response = await apiGetBanner<
            GetBannerResponse,
            { _id: string }
        >(data)
        return response
    }
)

export const updateBanner = async <T, U extends Record<string, unknown>>(
    _id: string, data: U
) => {
    const response = await apiPatchBanner<T, U>(_id, data)
    return response.data
}

export const deleteBanner = async <T, U extends Record<string, unknown>>(
    data: U
) => {
    const response = await apiDeleteBanner<T, U>(data)
    return response.data
}

const initialState: BannerEditState = {
    loading: true,
    bannerData: {},
}

const bannerEditSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getBanner.fulfilled, (state, action: any) => {
                state.bannerData = action.payload.data.result
                state.loading = false
            })
            .addCase(getBanner.pending, (state) => {
                state.loading = true
            })
    },
})

export default bannerEditSlice.reducer
