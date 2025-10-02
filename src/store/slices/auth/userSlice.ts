import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { SLICE_BASE_NAME } from './constants'
import get from 'lodash/get'
import { apiSubscribeToken /*, apiUnsubscribeToken*/ } from '@/services/FirebaseService'
import { stat } from 'fs'
import { has } from 'lodash'

export type UserState = {
    first_name?: string
    last_name?: string
    userName?: string
    phone?: string
    authority?: string[],
    enabled?: boolean
    needs_password_reset?: boolean
    pages?: { name: string; resources: Record<string, boolean | string> }[]
    apps?: string[]
    stores?: string[],
    tokens_notifications?: string[]
}

export const subscribeToken = createAsyncThunk(
    SLICE_BASE_NAME + '/subscribeToken',
    async (data: { token: string | string[], user_id: string }) => {
        const response: any = await apiSubscribeToken(data);
        return response.data
    }
);

// export const unSubscribeToken = createAsyncThunk(
//     SLICE_BASE_NAME + '/unSubscribeToken',
//     async (data: { tokens: string[] }) => {
//         const { tokens } = data;
//         tokens.forEach(async (token_id: string) => {
//             const response = await apiUnsubscribeToken({ token_id });
//             return response.data
//         });
//     }
// );

const initialState: UserState = {
    first_name: '',
    last_name: '',
    userName: '',
    phone: '',
    authority: [],
    pages: [],
    stores: [],
    apps: [],
    enabled: false,
    needs_password_reset: false,
    tokens_notifications: [],
}

const userSlice = createSlice({
    name: `${SLICE_BASE_NAME}/user`,
    initialState,
    reducers: {
        setUser(state, action) {
            state.first_name = action.payload.result.first_name
            state.last_name = action.payload.result.last_name
            state.userName = get(action, 'payload.result.username')
            state.authority = [get(action, 'payload.result.role.name', '')]
            state.pages = get(action, 'payload.result.role.pages', [])
            state.phone = action.payload.result.phone
            state.enabled = action.payload.result.enabled
            state.apps = action.payload.result.apps
            state.stores = action.payload.result.stores
        },
        removeUser() {
            return initialState
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(subscribeToken.fulfilled, (state, action: any) => {
                if (!(state.tokens_notifications || []).includes(action.payload.result.entity_id)) {
                    (state.tokens_notifications || []).push(action.payload.result.entity_id);
                }
            })
    },
})

export const { setUser, removeUser } = userSlice.actions
export default userSlice.reducer
