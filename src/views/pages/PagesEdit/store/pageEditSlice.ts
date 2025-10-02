import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
    apiGetPage,
    apiPatchPage,
    apiDeletePage,
} from '@/services/PagesService'

type PageData = {
    _id?: string
    name?: string
    app?: string
    pattern?: string
    enabled?: boolean
    type?: string
}

export type PageEditState = {
    loading: boolean
    pageData: PageData
}

type GetPageResponse = PageData

export const SLICE_NAME = 'pageEdit'

export const getPage = createAsyncThunk(
    SLICE_NAME + '/getPages',
    async (data: { _id: string }) => {
        const response = await apiGetPage<
            GetPageResponse,
            { _id: string }
        >(data)
        return response
    }
)

export const updatePage = async <T, U extends Record<string, unknown>>(
    _id: string, data: U
) => {
    const response = await apiPatchPage<T, U>(_id, data)
    return response.data
}

export const deletePage = async <T, U extends Record<string, unknown>>(
    data: U
) => {
    const response = await apiDeletePage<T, U>(data)
    return response.data
}

const initialState: PageEditState = {
    loading: true,
    pageData: {},
}

const pageEditSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getPage.fulfilled, (state, action: any) => {
                state.pageData = action.payload.data.result
                state.loading = false
            })
            .addCase(getPage.pending, (state) => {
                state.loading = true
            })
    },
})

export default pageEditSlice.reducer
