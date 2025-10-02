import { useEffect, useMemo, useRef } from 'react'
import Badge from '@/components/ui/Badge'
import DataTable from '@/components/shared/DataTable'
import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
// import { FiPackage } from 'react-icons/fi'
import {
    getUsers,
    setTableData,
    setSelectedUser,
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
import UserDeleteConfirmation from './UserDeleteConfirmation'
import { roles } from '../UserForm/BasicInformationFields'
import get from 'lodash/get'
import useAuth from '@/utils/hooks/useAuth'
import { USERS } from '@/constants/pages.constant'

type User = {
    id: string
    first_name: string
    last_name: string
    username: string
    phone: string
    enabled: boolean
    password: string
    repeat_password: string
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
        navigate(`/users/user-edit/${row._id}`)
    }

    const onDelete = () => {
        dispatch(toggleDeleteConfirmation(true))
        dispatch(setSelectedUser(row._id))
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

const UserTable = () => {
    const { user } = useAuth()
    const canEdit = user?.pages?.some(page => page.name === USERS && (page.resources.all === 'all' || page.resources.update === true)) ?? false;
    const canDelete = user?.pages?.some(page => page.name === USERS && (page.resources.all === 'all' || page.resources.delete === true)) ?? false;
    const tableRef = useRef<DataTableResetHandle>(null)

    const dispatch = useAppDispatch()

    const { pageIndex, pageSize, sort, query, total } = useAppSelector(
        (state) => state.userList.data.tableData
    )

    const filterData = useAppSelector(
        (state) => state.userList.data.filterData
    )

    const loading = useAppSelector(
        (state) => state.userList.data.loading
    )

    const data = useAppSelector(
        (state) => state.userList.data.userList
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

        dispatch(getUsers({ pageIndex, pageSize, sort, query, filterData }))
    }

    const columns: ColumnDef<User>[] = useMemo(
        () => [
            {
                header: 'Nombre',
                accessorKey: 'first_name',
                sortable: true,
            },
            {
                header: 'Apellido',
                accessorKey: 'last_name',
                sortable: true,
            },
            {
                header: 'Correo',
                accessorKey: 'email',
                sortable: true,
            },
            {
                header: 'Telefono',
                accessorKey: 'phone',
                sortable: true,
            },
            {
                header: 'Estado',
                accessorKey: 'enabled',
                cell: (props) => {
                    const { enabled } = props.row.original
                    const enabledConverted: number = enabled ? 1 : 0
                    return (
                        <div className="flex items-center gap-2">
                            <Badge
                                className={
                                    inventoryStatusColor[enabledConverted].dotClass
                                }
                            />
                            <span
                                className={`capitalize font-semibold ${inventoryStatusColor[enabledConverted].textClass}`}
                            >
                                {inventoryStatusColor[enabledConverted].label}
                            </span>
                        </div>
                    )
                },
            },
            {
                header: 'Rol',
                accessorKey: 'role.name',
                sortable: false,
                cell: (props) => {
                    return roles.find((role: any) => role.value._id === get(props, 'row.original.role'))?.label
                }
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
            <UserDeleteConfirmation />
        </>
    )
}

export default UserTable
