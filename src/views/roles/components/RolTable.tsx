import { useEffect, useMemo, useRef } from 'react'
import Badge from '@/components/ui/Badge'
import DataTable from '@/components/shared/DataTable'
import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
import {
    getRoles,
    setTableData,
    setSelectedRol,
    toggleDeleteConfirmation,
    useAppDispatch,
    useAppSelector,
    getAllPages,
} from '../store'
import useThemeClass from '@/utils/hooks/useThemeClass'
import { useNavigate } from 'react-router-dom'
import cloneDeep from 'lodash/cloneDeep'
import type {
    DataTableResetHandle,
    OnSortParam,
    ColumnDef,
} from '@/components/shared/DataTable'
import RolDeleteConfirmation from './RolDeleteConfirmation'
import get from 'lodash/get'
import { ROLES } from '@/constants/pages.constant'
import useAuth from '@/utils/hooks/useAuth'

type Rol = {
    id: string
    name: string
    description: string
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
        navigate(`/roles/rol-edit/${row._id}`)
    }

    const onDelete = () => {
        dispatch(toggleDeleteConfirmation(true))
        dispatch(setSelectedRol(row._id))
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

const RolTable = () => {
    const { user } = useAuth()
    const canEdit = user?.pages?.some(page => page.name === ROLES && (page.resources.all === 'all' || page.resources.update === true)) ?? false;
    const canDelete = user?.pages?.some(page => page.name === ROLES && (page.resources.all === 'all' || page.resources.delete === true)) ?? false;
    const tableRef = useRef<DataTableResetHandle>(null)

    const dispatch = useAppDispatch()

    const { pageIndex, pageSize, sort, query, total } = useAppSelector(
        (state) => state.rolList.data.tableData
    )

    const filterData = useAppSelector(
        (state) => state.rolList.data.filterData
    )

    const loading = useAppSelector(
        (state) => state.rolList.data.loading
    )

    const data = useAppSelector(
        (state) => state.rolList.data.rolList
    )

    const { pagesList } = useAppSelector((state) => state.rolList.data);

    useEffect(() => {
        if (data && data.length > 0) {
            dispatch(setSelectedRol(data[0]))
        }
    }, [data])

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
        dispatch(getRoles({ pageIndex, pageSize, sort, query, filterData }))
        //dispatch(getAllPages())
    }

    const columns: ColumnDef<Rol>[] = useMemo(
        () => [
            {
                header: 'Nombre',
                accessorKey: 'name',
                sortable: true,
            },
            {
                header: 'Descripcion',
                accessorKey: 'description',
                sortable: true,
            },
            {
                header: 'Paginas',
                accessorKey: 'pages',
                sortable: true,
                cell: (props) => {
                    const clonePages: any = cloneDeep(pagesList)
                    return (get(props, 'row.original.pages') || []).map((resource: any) => {
                        const found: any = clonePages.find((item: any) => item._id === resource._id);
                        return found ? found.name : undefined;
                    })
                        .filter(name => name !== undefined)
                        .join(", ");
                }
            },
            {
                header: 'Acciones',
                id: 'action',
                cell: (props) => <ActionColumn row={props.row.original} canEdit={canEdit} canDelete={canDelete} />,
            },
        ],
        [pagesList]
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
            <RolDeleteConfirmation />
        </>
    )
}

export default RolTable
