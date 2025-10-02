import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TableQueries } from '@/@types/common'
import { apiDeleteUser, apiGetStores, apiGetUsers } from '@/services/UsersService'

type Rol = {
    _id: string
    name: string
}

type User = {
    id: string
    first_name: string
    last_name: string
    username: string
    phone: string
    enabled: boolean
    password: string
    repeat_password: string
    role: Rol
}

type Users = User[]

type GetUsersResponse = {
    current_page: number
    items: Users[]
    per_page: number
    total_items: number
    total_pages: number
}

type FilterQueries = {
    first_name: string
    last_name: string
    username: string
    phone: string
}

export type UserListState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedUser: string
    tableData: TableQueries
    filterData: FilterQueries
    userList: User[]
    storeList: any[]
}

type GetUsersRequest = TableQueries & { filterData?: FilterQueries }

export const SLICE_NAME = 'userList'

export const getUsers = createAsyncThunk(
    SLICE_NAME + '/getUsers',
    async (data: GetUsersRequest) => {
        const response: any = await apiGetUsers<
            GetUsersResponse,
            GetUsersRequest
        >(data)
        return response
    }
)

export const getStores = createAsyncThunk(
    SLICE_NAME + '/getStores',
    async () => {
        const response: any = await apiGetStores<
            GetUsersResponse,
            GetUsersRequest
        >()
        return response
    }
)

export const deleteUser = async (data: { id: string | string[] }) => {
    const response = await apiDeleteUser<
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

const initialState: UserListState = {
    loading: false,
    deleteConfirmation: false,
    selectedUser: '',
    userList: [],
    tableData: initialTableData,
    filterData: {
        first_name: '',
        last_name: '',
        username: '',
        phone: '',
    },
    storeList: [],
}

const userListSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {
        updateUserList: (state, action) => {
            state.userList = action.payload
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
        setSelectedUser: (state, action) => {
            state.selectedUser = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getUsers.fulfilled, (state, action: any) => {
                state.userList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getUsers.pending, (state) => {
                state.loading = true
            }).addCase(getUsers.rejected, (state) => {
                state.loading = false
            })
            .addCase(getStores.fulfilled, (state, action: any) => {
                state.storeList = action.payload.data.result.items
                state.loading = false
            })
            ;
    },
})

export const {
    updateUserList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedUser,
} = userListSlice.actions

export default userListSlice.reducer
