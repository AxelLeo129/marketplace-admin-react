import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TableQueries } from '@/@types/common'
import { apiDeleteCatalog, apiGetCatalogs } from '@/services/CatalogsService'
import { apiGetStores } from '@/services/StoresService'

export type Availability = {
    day: string,
    start: number,
    end: number
}

type Catalog = {
    id: string
    name: string
    store_id: string
    availability: Availability[]
    enabled: boolean
}

type GetCatalogsResponse = {
    current_page: number
    items: Catalog[]
    per_page: number
    total_items: number
    total_pages: number
}

type FilterQueries = {
    name: string
    description: string
}

export type CatalogListState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedCatalog: string
    tableData: TableQueries
    filterData: FilterQueries
    catalogList: Catalog[]
    storeList: []
}

type GetCatalogsRequest = TableQueries & { filterData?: FilterQueries }

export const SLICE_NAME = 'catalogList'

export const getCatalogs = createAsyncThunk(
    SLICE_NAME + '/getCatalogs',
    async (data: GetCatalogsRequest) => {
        const response: any = await apiGetCatalogs<
            GetCatalogsResponse,
            GetCatalogsRequest
        >(data)
        return response
    }
)

export const getStores = createAsyncThunk(
    SLICE_NAME + '/getStores',
    async (data: GetCatalogsRequest) => {
        const response: any = await apiGetStores<
        GetCatalogsResponse,
        GetCatalogsRequest
        >(data)
        return response
    }
)

export const deleteCatalogs = async (storeId: string, data: { id: string | string[] }) => {
    const response = await apiDeleteCatalog({store_id: storeId, ...data})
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

const initialState: CatalogListState = {
    loading: false,
    deleteConfirmation: false,
    selectedCatalog: '',
    catalogList: [],
    storeList: [],
    tableData: initialTableData,
    filterData: {
        name: '',
        description: '',
    },
}

const catalogListSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {
        updateCatalogList: (state, action) => {
            state.catalogList = action.payload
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
        setSelectedCatalog: (state, action) => {
            state.selectedCatalog = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCatalogs.fulfilled, (state, action: any) => {
                state.catalogList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getCatalogs.pending, (state) => {
                state.loading = true
            })
            .addCase(getCatalogs.rejected, (state) => {
                state.loading = false
            })
            .addCase(getStores.fulfilled, (state, action: any) => {
                state.storeList = action.payload.data.result.items
                state.loading = false
            });
    },
})

export const {
    updateCatalogList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedCatalog,
} = catalogListSlice.actions

export default catalogListSlice.reducer
