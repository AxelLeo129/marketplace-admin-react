import { useEffect, useMemo, useRef } from 'react'
import Badge from '@/components/ui/Badge'
import DataTable from '@/components/shared/DataTable'
import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
import {
    getBanners,
    setTableData,
    setSelectedBanner,
    toggleDeleteConfirmation,
    useAppDispatch,
    useAppSelector,
    Banner,
} from '../store'
import useThemeClass from '@/utils/hooks/useThemeClass'
import { useNavigate } from 'react-router-dom'
import cloneDeep from 'lodash/cloneDeep'
import type {
    DataTableResetHandle,
    OnSortParam,
    ColumnDef,
} from '@/components/shared/DataTable'
import BannerDeleteConfirmation from './BannerDeleteConfirmation'
import useAuth from '@/utils/hooks/useAuth'
import { BANNERS } from '@/constants/pages.constant'
import get from 'lodash/get'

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
        navigate(`/banners/banner-edit/${row._id}`)
    }

    const onDelete = () => {
        dispatch(toggleDeleteConfirmation(true))
        dispatch(setSelectedBanner(row._id))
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

const BannerTable = () => {
    const { user } = useAuth()
    const canEdit = user?.pages?.some(page => page.name === BANNERS && (page.resources.all === 'all' || page.resources.update === true)) ?? false;
    const canDelete = user?.pages?.some(page => page.name === BANNERS && (page.resources.all === 'all' || page.resources.delete === true)) ?? false;
    const tableRef = useRef<DataTableResetHandle>(null)

    const dispatch = useAppDispatch()

    const { pageIndex, pageSize, sort, query, total } = useAppSelector(
        (state) => state.bannerList.data.tableData
    )

    const filterData = useAppSelector(
        (state) => state.bannerList.data.filterData
    )

    const loading = useAppSelector(
        (state) => state.bannerList.data.loading
    )

    const data = useAppSelector(
        (state) => state.bannerList.data.bannerList
    )

    const { storeList } = useAppSelector((state) => state.bannerList.data);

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
        dispatch(getBanners({ pageIndex, pageSize, sort, query, filterData }))
        //dispatch(getStores())
    }

    const columns: ColumnDef<Banner>[] = useMemo(
        () => [
            {
                header: 'Imagen',
                accessorKey: 'thumbnail_url',
                cell: ({ row }) => <img src={row.original.thumbnail_url} alt={row.original.name} className="w-12 h-12 object-cover rounded-sm" />,
            },
            {
                header: 'Nombre',
                accessorKey: 'name',
                sortable: true,
            },
            {
                header: 'Descripción',
                accessorKey: 'description',
                sortable: true,
            },
            {
                header: 'Tienda',
                accessorKey: 'store_id',
                sortable: false,
                cell: (props) => {
                    const cloneStores: any = cloneDeep(storeList)
                    return cloneStores.find((store: any) => store._id === get(props, 'row.original.store_id'))?.name || ''
                }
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
        [storeList]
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
            <BannerDeleteConfirmation />
        </>
    )
}

export default BannerTable
