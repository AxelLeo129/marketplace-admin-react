import { useEffect, useMemo, useRef } from 'react'
import DataTable from '@/components/shared/DataTable'
import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
import {
    getCategories,
    setTableData,
    setSelectedCategory,
    toggleDeleteConfirmation,
    useAppDispatch,
    useAppSelector,
} from '../store'
import useThemeClass from '@/utils/hooks/useThemeClass'
import { useNavigate } from 'react-router-dom'
import cloneDeep from 'lodash/cloneDeep'
import type {
    DataTableResetHandle,
    OnSortParam,
    ColumnDef,
} from '@/components/shared/DataTable'
import CategoryDeleteConfirmation from './CategoryDeleteConfirmation'
import get from 'lodash/get'
import useAuth from '@/utils/hooks/useAuth'
import { CATEGORIES } from '@/constants/pages.constant'

type Category = {
    id: string
    name: string
    _deleted: boolean
}

const ActionColumn = ({ row, canEdit, canDelete }: { row: any, canEdit: boolean, canDelete: boolean }) => {
    const dispatch = useAppDispatch()
    const { textTheme } = useThemeClass()
    const navigate = useNavigate()

    const onEdit = () => {
        navigate(`/categories/category-edit/${row._id}`)
    }

    const onDelete = () => {
        dispatch(toggleDeleteConfirmation(true))
        dispatch(setSelectedCategory(row._id))
    }

    return (
        <div className="flex justify-end text-lg">
            {canEdit && (
                <span
                    className={`cursor-pointer p-2 hover:${textTheme}`}
                    onClick={onEdit}
                >
                    <HiOutlinePencil />
                </span>
            )}
            {canDelete && (
                <span
                    className="cursor-pointer p-2 hover:text-red-500"
                    onClick={onDelete}
                >
                    <HiOutlineTrash />
                </span>
            )}
        </div>
    )
}

const CategoryTable = () => {
    const { user } = useAuth()
    const canEdit = user?.pages?.some(page => page.name === CATEGORIES && (page.resources.all === 'all' || page.resources.update === true)) ?? false;
    const canDelete = user?.pages?.some(page => page.name === CATEGORIES && (page.resources.all === 'all' || page.resources.delete === true)) ?? false;
    const tableRef = useRef<DataTableResetHandle>(null)

    const dispatch = useAppDispatch()

    const { pageIndex, pageSize, sort, query, total } = useAppSelector(
            (state) => state.categoryList.data.tableData
        )

    const filterData = useAppSelector(
        (state) => state.categoryList.data.filterData
    )

    const loading = useAppSelector(
        (state) => state.categoryList.data.loading
    )

    const data = useAppSelector(
            (state) => state.categoryList.data.categoryList
        )

    useEffect(() => {
        fetchData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pageIndex, pageSize, sort?.key, sort?.order])

    useEffect(() => {
        if (tableRef) {
            tableRef.current?.resetSorting()
        }
    }, [filterData])

    const tableData = useMemo(
        () => ({ pageIndex, pageSize, sort, query, total }),
        [pageIndex, pageSize, sort, query, total]
    )

    // const reloadCategories = () => {
    //     const storeId = location.pathname.substring(
    //         location.pathname.lastIndexOf('/') + 1
    //     )
    //     dispatch(getCategoriesByStore({
    //         store_id: storeId,
    //         pageIndex,
    //         pageSize,
    //         sort: sort?.key,
    //         order: sort?.order,
    //         query,
    //     }))
    // }

    const fetchData = () => {
        dispatch(getCategories({ pageIndex, pageSize, sort, query, filterData }))
    }

    const columns: ColumnDef<Category>[] = useMemo(
        () => [
            {
                header: 'No.',
                accessorKey: 'order',
                sortable: true,
            },
            {
                header: 'Nombre',
                accessorKey: 'name',
                sortable: true,
            },
            {
                header: 'Acciones',
                id: 'action',
                cell: (props) => <ActionColumn row={props.row.original} canEdit={canEdit} canDelete={canDelete} />,
            }
        ],
        []
    )

    const onPaginationChange = (page: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = page
        dispatch(setTableData(newTableData))
        // const storeId = location.pathname.substring(
        //     location.pathname.lastIndexOf('/') + 1
        // )
        // dispatch(getCategoriesByStore({
        //     store_id: storeId,
        //     pageIndex: page,
        //     pageSize,
        //     sort: sort?.key,
        //     order: sort?.order,
        //     query
        // }))
    }

    const onSelectChange = (value: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageSize = Number(value)
        newTableData.pageIndex = 1
        dispatch(setTableData(newTableData))
    }

    const onSort = (sort: OnSortParam) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        dispatch(setTableData(newTableData))
    }

    return (
        <>
            <DataTable
                ref={tableRef}
                columns={columns}
                data={data}
                skeletonAvatarColumns={[0]}
                skeletonAvatarProps={{ className: 'rounded-md' }}
                loading={loading}
                pagingData={{
                    total: tableData.total as number,
                    pageIndex: tableData.pageIndex as number,
                    pageSize: tableData.pageSize as number,
                }}
                onPaginationChange={onPaginationChange}
                onSelectChange={onSelectChange}
                onSort={onSort}
            />
            <CategoryDeleteConfirmation />
        </>
    )
}

export default CategoryTable
