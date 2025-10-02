import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TableQueries } from '@/@types/common'
import { apiDeleteCategory, apiGetCategories } from '@/services/CategoriesService'

type Category = {
    id: string
    name: string
    _deleted: boolean
}

type GetCategoriesResponse = {
    current_page: number
    items: Category[]
    per_page: number
    total_items: number
    total_pages: number
}

type FilterQueries = {
    name: string
    description: string
}

export type CategoryListState = {
    loading: boolean
    deleteConfirmation: boolean
    selectedCategory: string
    tableData: TableQueries
    filterData: FilterQueries
    categoryList: Category[]
}

type GetCategoriesRequest = TableQueries & { filterData?: FilterQueries }

export const SLICE_NAME = 'categoryList'

export const getCategories = createAsyncThunk(
    SLICE_NAME + '/getCategories',
    async (data: GetCategoriesRequest) => {
        const response: any = await apiGetCategories<
            GetCategoriesResponse,
            GetCategoriesRequest
        >(data)
        return response
    }
)

export const deleteCategory = async (data: { id: string | string[] }) => {
    const response = await apiDeleteCategory({...data})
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

const initialState: CategoryListState = {
    loading: false,
    deleteConfirmation: false,
    selectedCategory: '',
    categoryList: [],
    tableData: initialTableData,
    filterData: {
        name: '',
        description: '',
    },
}

const categoryListSlice = createSlice({
    name: `${SLICE_NAME}/state`,
    initialState,
    reducers: {
        updateCategoryList: (state, action) => {
            state.categoryList = action.payload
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
        setSelectedCategory: (state, action) => {
            state.selectedCategory = action.payload
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCategories.fulfilled, (state, action: any) => {
                state.categoryList = action.payload.data.result.items
                state.tableData.total = action.payload.data.result.total_items
                state.loading = false
            })
            .addCase(getCategories.pending, (state) => {
                state.loading = true
            }).addCase(getCategories.rejected, (state) => {
                state.loading = false
            });
    },
})

export const {
    updateCategoryList,
    setTableData,
    setFilterData,
    toggleDeleteConfirmation,
    setSelectedCategory,
} = categoryListSlice.actions

export default categoryListSlice.reducer
