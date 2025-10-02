import { useEffect, useMemo, useRef } from 'react'
import Badge from '@/components/ui/Badge'
import DataTable from '@/components/shared/DataTable'
import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
import {
    getPages,
    setTableData,
    setSelectedPage,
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
import PageDeleteConfirmation from './PageDeleteConfirmation'
import { apps } from '../PageList'
import useAuth from '@/utils/hooks/useAuth'
import { PAGES } from '@/constants/pages.constant'

type Page = {
    id: string
    name: string
    app: string
    pattern: string
    enabled: boolean
    type: string
}

const inventoryStatusColor: Record<
    number,
    {
        label: string
        dotClass: string
        textClass: string
    }
> = {
    0: {
        label: 'Inactivo',
        dotClass: 'bg-red-500',
        textClass: 'text-red-500',
    },
    1: {
        label: 'Activo',
        dotClass: 'bg-emerald-500',
        textClass: 'text-emerald-500',
    },
}

const ActionColumn = ({ row, canEdit, canDelete }: { row: any, canEdit: boolean, canDelete: boolean }) => {
    const dispatch = useAppDispatch()
    const { textTheme } = useThemeClass()
    const navigate = useNavigate()

    const onEdit = () => {
        navigate(`/pages/page-edit/${row._id}`)
    }

    const onDelete = () => {
        dispatch(toggleDeleteConfirmation(true))
        dispatch(setSelectedPage(row._id))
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

const PageTable = () => {
    const { user } = useAuth()
    const canEdit = user?.pages?.some(page => page.name === PAGES && (page.resources.all === 'all' || page.resources.update === true)) ?? false;
    const canDelete = user?.pages?.some(page => page.name === PAGES && (page.resources.all === 'all' || page.resources.delete === true)) ?? false;
    const tableRef = useRef<DataTableResetHandle>(null)

    const dispatch = useAppDispatch()

    const { pageIndex, pageSize, sort, query, total } = useAppSelector(
        (state) => state.pageList.data.tableData
    )

    const filterData = useAppSelector(
        (state) => state.pageList.data.filterData
    )

    const loading = useAppSelector(
        (state) => state.pageList.data.loading
    )

    const data = useAppSelector(
        (state) => state.pageList.data.pageList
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

    const fetchData = () => {

        dispatch(getPages({ pageIndex, pageSize, sort, query, filterData }))
    }

    const columns: ColumnDef<Page>[] = useMemo(
        () => [
            {
                header: 'Nombre',
                accessorKey: 'name',
                sortable: true,
            },
            {
                header: 'Patron',
                accessorKey: 'pattern',
                sortable: true,
            },
            {
                header: 'App',
                accessorKey: 'app',
                sortable: true,
                cell: ({ row }) => {
                    const app = apps.find(app => app.value._id === row.original.app);
                    return app ? app.label : 'Desconocido';
                },
            },
            {
                header: 'Acciones',
                id: 'action',
                cell: (props) => <ActionColumn row={props.row.original} canEdit={canEdit} canDelete={canDelete} />,
            },
        ],
        []
    )

    const onPaginationChange = (page: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = page
        dispatch(setTableData(newTableData))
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
            <PageDeleteConfirmation />
        </>
    )
}

export default PageTable
