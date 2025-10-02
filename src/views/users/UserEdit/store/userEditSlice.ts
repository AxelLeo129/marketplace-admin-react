import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
    apiGetUser,
    apiPatchUser,
    apiDeleteUser,
} from '@/services/UsersService'

type UserData = {
    _id?: string
    name?: string
    first_name?: string
    last_name?: string
    username?: string
    enabled?: boolean
    apps?: string[]
    stores?: string[]
}

export type UserEditState = {
    loading: boolean
    userData: UserData
}

type GetUserResponse = UserData

export const SLICE_NAME = 'userEdit'

export const getUser = createAsyncThunk(
    SLICE_NAME + '/getUsers',
    async (data: { _id: string }) => {
        const response = await apiGetUser<
            GetUserResponse,
            { _id: string }
        >(data)
        return response
    }
)

export const updateUser = async <T, U extends Record<string, unknown>>(
    _id: string, data: U
) => {
    const response = await apiPatchUser<T, U>(_id, data)
    return response.data
}

export const deleteUser = async <T, U extends Record<string, unknown>>(
    data: U
) => {
    const response = await apiDeleteUser<T, U>(data)
    return response.data
}

const initialState: UserEditState = {
    loading: true,
    userData: {},
}

const userEditSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getUser.fulfilled, (state, action: any) => {
                const user = action.payload.data.result;
                state.userData = {
                    ...user,
                    role: user.role?._id || "",
                };
                state.loading = false
            })
            .addCase(getUser.pending, (state) => {
                state.loading = true
            })
    },
})

export default userEditSlice.reducer
