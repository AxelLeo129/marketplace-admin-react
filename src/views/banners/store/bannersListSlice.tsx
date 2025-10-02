import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TableQueries } from '@/@types/common'
import { apiAllStores, apiDeleteBanner, apiGetBanners } from '@/services/BannersService'

export type Banner = {
    id?: string
    name?: string
    description?: string
    store_id?: string
    enabled?: boolean
    thumbnail_url?: string
}

type GetBannersResponse = {
    current_page: number
    items: Banner[]
    per_page: number
    total_items: number
    total_pages: number
}

type FilterQueries = {
    name: string
    description: string
}

export type BannerListState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedBanner: string
    tableData: TableQueries
    filterData: FilterQueries
    bannerList: Banner[]
    storeList: []
}

type GetBannersRequest = TableQueries & { filterData?: FilterQueries }

export const SLICE_NAME = 'bannerList'

export const getBanners = createAsyncThunk(
    SLICE_NAME + '/getBanners',
    async (data: GetBannersRequest) => {
        const response: any = await apiGetBanners<
            GetBannersResponse,
            GetBannersRequest
        >(data)
        return response
    }
)

export const getStores = createAsyncThunk(
    SLICE_NAME + '/getStores',
    async () => {
        const response: any = await apiAllStores<
            GetBannersResponse,
            GetBannersRequest
        >()
        return response
    }
)

export const deleteBanner = async (data: { id: string | string[] }) => {
    const response = await apiDeleteBanner<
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

const initialState: BannerListState = {
    loading: false,
    deleteConfirmation: false,
    selectedBanner: '',
    bannerList: [],
    tableData: initialTableData,
    filterData: {
        name: '',
        description: '',
    },
    storeList: [],
}

const bannerListSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {
        updateBannerList: (state, action) => {
            state.bannerList = action.payload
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
        setSelectedBanner: (state, action) => {
            state.selectedBanner = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getBanners.fulfilled, (state, action: any) => {
                state.bannerList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getBanners.pending, (state) => {
                state.loading = true
            })
            .addCase(getBanners.rejected, (state) => {
                state.loading = false
            })
            .addCase(getStores.fulfilled, (state, action: any) => {
                state.storeList = action.payload.data.result.items
            });
    },
})

export const {
    updateBannerList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedBanner,
} = bannerListSlice.actions

export default bannerListSlice.reducer
