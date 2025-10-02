import { useEffect, useMemo, useRef } from 'react'
import Badge from '@/components/ui/Badge'
import DataTable from '@/components/shared/DataTable'
import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
// import { FiPackage } from 'react-icons/fi'
import {
    getCoupons,
    setTableData,
    setSelectedCoupon,
    toggleDeleteConfirmation,
    useAppDispatch,
    useAppSelector,
    Coupon,
} from '../store'
import useThemeClass from '@/utils/hooks/useThemeClass'
import { useNavigate } from 'react-router-dom'
import cloneDeep from 'lodash/cloneDeep'
import type {
    DataTableResetHandle,
    OnSortParam,
    ColumnDef,
} from '@/components/shared/DataTable'
import CouponDeleteConfirmation from './CouponDeleteConfirmation'
import useAuth from '@/utils/hooks/useAuth'
import { COUPONS } from '@/constants/pages.constant'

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

const typeTranslations: Record<string, string> = {
    percentage: 'Porcentaje',
    fixed: 'Fijo',
};

const scopeTranslations: Record<string, string> = {
    code: 'Código',
    global: 'Global',
};

const ActionColumn = ({ row, canEdit, canDelete }: { row: any, canEdit: boolean, canDelete: boolean }) => {
    const dispatch = useAppDispatch()
    const { textTheme } = useThemeClass()
    const navigate = useNavigate()

    const onEdit = () => {
        navigate(`/coupons/coupon-edit/${row._id}`)
    }

    const onDelete = () => {
        dispatch(toggleDeleteConfirmation(true))
        dispatch(setSelectedCoupon(row._id))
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

const CouponTable = () => {
    const { user } = useAuth()
    const canEdit = user?.pages?.some(page => page.name === COUPONS && (page.resources.all === 'all' || page.resources.update === true)) ?? false;
    const canDelete = user?.pages?.some(page => page.name === COUPONS && (page.resources.all === 'all' || page.resources.delete === true)) ?? false;
    const tableRef = useRef<DataTableResetHandle>(null)

    const dispatch = useAppDispatch()

    const { pageIndex, pageSize, sort, query, total } = useAppSelector(
        (state) => state.couponList.data.tableData
    )

    const filterData = useAppSelector(
        (state) => state.couponList.data.filterData
    )

    const loading = useAppSelector(
        (state) => state.couponList.data.loading
    )

    const data = useAppSelector(
        (state) => state.couponList.data.couponList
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

        dispatch(getCoupons({ pageIndex, pageSize, sort, query, filterData }))
    }

    const columns: ColumnDef<Coupon>[] = useMemo(
        () => [
            {
                header: 'Código',
                accessorKey: 'code',
                sortable: true,
            },
            {
                header: 'Tipo',
                accessorKey: 'type',
                sortable: true,
                cell: (props) => {
                    const { type } = props.row.original
                    return (
                        <span>{typeTranslations[type || ''] || type}</span>
                    )
                },
            },
            {
                header: 'Alcance',
                accessorKey: 'scope',
                sortable: true,
                cell: (props) => {
                    const { scope } = props.row.original
                    return (
                        <span>{scopeTranslations[scope || ''] || scope}</span>
                    )
                },
            },
            {
                header: 'Valor',
                accessorKey: 'value',
                sortable: true,
                cell: ({ row }) => {
                    const { value } = row.original;
                    return (
                        <div>
                            <span>${(value || 0).toFixed(2)}</span>
                        </div>
                    );
                },
            },
            {
                header: 'Inicio',
                accessorKey: 'start_date',
                sortable: true,
                cell: (props) => {
                    const { start_date } = props.row.original
                    return (
                        <span>
                            {new Date(start_date || '').toLocaleDateString('es-ES', {
                                year: 'numeric',
                                month: '2-digit',
                                day: '2-digit',
                            })}
                        </span>
                    )
                },
            },
            {
                header: 'Fin',
                accessorKey: 'end_date',
                sortable: true,
                cell: (props) => {
                    const { end_date } = props.row.original
                    return (
                        <span>
                            {new Date(end_date || '').toLocaleDateString('es-ES', {
                                year: 'numeric',
                                month: '2-digit',
                                day: '2-digit',
                            })}
                        </span>
                    )
                },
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
            <CouponDeleteConfirmation />
        </>
    )
}

export default CouponTable
