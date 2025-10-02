import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TableQueries } from '@/@types/common'
import { apiDeletePage, apiGetPages } from '@/services/PagesService'

type Page = {
    id: string
    name: string
    app: string
    pattern: string
    enabled: boolean
    type: string
}

type GetPagesResponse = {
    current_page: number
    items: Page[]
    per_page: number
    total_items: number
    total_pages: number
}

type FilterQueries = {
    name: string
    description: string
}

export type PageListState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedPage: string
    tableData: TableQueries
    filterData: FilterQueries
    pageList: Page[]
}

type GetPagesRequest = TableQueries & { filterData?: FilterQueries }

export const SLICE_NAME = 'pageList'

export const getPages = createAsyncThunk(
    SLICE_NAME + '/getPages',
    async (data: GetPagesRequest) => {
        const response: any = await apiGetPages<
            GetPagesResponse,
            GetPagesRequest
        >(data)
        return response
    }
)

export const deletePage = async (data: { id: string | string[] }) => {
    const response = await apiDeletePage<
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

const initialState: PageListState = {
    loading: false,
    deleteConfirmation: false,
    selectedPage: '',
    pageList: [],
    tableData: initialTableData,
    filterData: {
        name: '',
        description: '',
    },
}

const pageListSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {
        updatePageList: (state, action) => {
            state.pageList = action.payload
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
        setSelectedPage: (state, action) => {
            state.selectedPage = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getPages.fulfilled, (state, action: any) => {
                state.pageList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getPages.pending, (state) => {
                state.loading = true
            }).addCase(getPages.rejected, (state) => {
                state.loading = false
            });
    },
})

export const {
    updatePageList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedPage,
} = pageListSlice.actions

export default pageListSlice.reducer
