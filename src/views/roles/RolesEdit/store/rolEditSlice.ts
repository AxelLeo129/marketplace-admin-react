import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
    apiGetRol,
    apiPatchRol,
    apiDeleteRol,
} from '@/services/RolesService'

type RolData = {
    _id?: string
    name?: string
    description?: string
}

export type RolEditState = {
    loading: boolean
    rolData: RolData
}

type GetRolResponse = RolData

export const SLICE_NAME = 'rolEdit'

export const getRol = createAsyncThunk(
    SLICE_NAME + '/getRoles',
    async (data: { _id: string }) => {
        const response = await apiGetRol<
            GetRolResponse,
            { _id: string }
        >(data)
        return response
    }
)

export const updateRol = async <T, U extends Record<string, unknown>>(
    _id: string, data: U
) => {
    const response = await apiPatchRol<T, U>(_id, data)
    return response.data
}

export const deleteRol = async <T, U extends Record<string, unknown>>(
    data: U
) => {
    const response = await apiDeleteRol<T, U>(data)
    return response.data
}

const initialState: RolEditState = {
    loading: true,
    rolData: {},
}

const rolEditSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getRol.fulfilled, (state, action: any) => {
                state.rolData = action.payload.data.result
                state.loading = false
            })
            .addCase(getRol.pending, (state) => {
                state.loading = true
            })
    },
})

export default rolEditSlice.reducer
