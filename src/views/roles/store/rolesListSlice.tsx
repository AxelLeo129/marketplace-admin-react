import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TableQueries } from '@/@types/common'
import { apiDeleteRol, apiGetRoles } from '@/services/RolesService'
import { apiGetAllPages } from '@/services/PagesService'

type Rol = {
    id: string
    name: string
    description: string
}

type Roles = Rol[]

type GetRolesResponse = {
    current_page: number
    items: Roles[]
    per_page: number
    total_items: number
    total_pages: number
}

type FilterQueries = {
    name: string
    description: string
}

export type RolListState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedRol: string
    tableData: TableQueries
    filterData: FilterQueries
    rolList: Rol[],
    pagesList: []
}

type GetRolesRequest = TableQueries & { filterData?: FilterQueries }

export const SLICE_NAME = 'rolList'

export const getRoles = createAsyncThunk(
    SLICE_NAME + '/getRoles',
    async (data: GetRolesRequest) => {
        const response: any = await apiGetRoles<
            GetRolesResponse,
            GetRolesRequest
        >(data)
        return response
    }
)

export const getAllPages = createAsyncThunk(
    SLICE_NAME + '/getAllPages',
    async () => {
        const response: any = await apiGetAllPages()
        return response
    }
)

export const deleteRol = async (data: { id: string | string[] }) => {
    const response = await apiDeleteRol<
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

const initialState: RolListState = {
    loading: false,
    deleteConfirmation: false,
    selectedRol: '',
    rolList: [],
    pagesList: [],
    tableData: initialTableData,
    filterData: {
        name: '',
        description: '',
    },
}

const rolListSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {
        updateRolList: (state, action) => {
            state.rolList = action.payload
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
        setSelectedRol: (state, action) => {
            state.selectedRol = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getRoles.fulfilled, (state, action: any) => {
                state.rolList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getRoles.pending, (state) => {
                state.loading = true
            })
            .addCase(getRoles.rejected, (state) => {
                state.loading = false
            })
            .addCase(getAllPages.fulfilled, (state, action: any) => {
                state.pagesList = action.payload.data.result
                state.loading = false
            })
    },
})

export const {
    updateRolList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedRol,
} = rolListSlice.actions

export default rolListSlice.reducer
