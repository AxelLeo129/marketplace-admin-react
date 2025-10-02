import { useEffect, useMemo, useRef } from 'react'
import DataTable from '@/components/shared/DataTable'
import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
import {
    setTableData,
    setSelectedCatalog,
    toggleDeleteConfirmation,
    useAppDispatch,
    useAppSelector as useCatalogSelector,
    Availability,
} from '../store'
import useThemeClass from '@/utils/hooks/useThemeClass'
import cloneDeep from 'lodash/cloneDeep'
import type {
    DataTableResetHandle,
    OnSortParam,
    ColumnDef,
} from '@/components/shared/DataTable'
import CatalogDeleteConfirmation from './CatalogDeleteConfirmation'
import get from 'lodash/get'
import { getCatalogsByStore, useAppSelector as useStoreSelector } from '@/views/stores/StoreEdit/store'
import isEmpty from 'lodash/isEmpty'
import DoubleSidedImage from '@/components/shared/DoubleSidedImage'
import Loading from '@/components/shared/Loading'

type Catalog = {
    id: string
    name: string
    store_id: string
    availability: Availability[]
    enabled: boolean
}

const ActionColumn = ({ row, onEdit, onDelete }: { row: any, onEdit: any, onDelete: any }) => {
    const { textTheme } = useThemeClass()

    return (
        <div className="flex justify-end text-lg">
            <span className={`cursor-pointer p-2 hover:${textTheme}`} onClick={onEdit}>
                <HiOutlinePencil />
            </span>
            <span className="cursor-pointer p-2 hover:text-red-500" onClick={onDelete}>
                <HiOutlineTrash />
            </span>
        </div>
    )
}

const CatalogTable = ({ setViewMode }: any) => {
    const tableRef = useRef<DataTableResetHandle>(null)

    const dispatch = useAppDispatch()

    const { current_page: pageIndex, per_page: pageSize, sort, query, total_items: total } = useStoreSelector(
        (state) => state.storeEdit.data.catalogs
    )

    const filterData = useCatalogSelector(
        (state) => state.catalogList.data.filterData
    )

    const loading = useCatalogSelector(
        (state) => state.catalogList.data.loading
    )

    const data = useStoreSelector(
        (state) => state.storeEdit.data.catalogs.items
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

    const reloadCatalogs = () => {
        const storeId = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        dispatch(getCatalogsByStore({
            store_id: storeId,
            pageIndex,
            pageSize,
            sort: sort?.key,
            order: sort?.order,
            query,
        }))
    }

    const fetchData = () => {
    }

    const columns: ColumnDef<Catalog>[] = useMemo(
        () => [
            {
                header: 'Nombre',
                accessorKey: 'name',
                sortable: true,
            },
            {
                header: 'Acciones',
                id: 'action',
                cell: (props) => {
                    return (
                        <ActionColumn
                            row={props.row.original}
                            onEdit={() => {
                                dispatch(setSelectedCatalog(get(props.row.original, '_id')))
                                setViewMode('edit')
                            }}
                            onDelete={() => {
                                dispatch(toggleDeleteConfirmation(true))
                                dispatch(setSelectedCatalog(get(props.row.original, '_id')))
                            }}
                        />
                    )
                },
            },
        ],
        []
    )

    const onPaginationChange = (page: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = page
        dispatch(setTableData(newTableData))
        const storeId = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        dispatch(getCatalogsByStore({
            store_id: storeId,
            pageIndex: page,
            pageSize,
            sort: sort?.key,
            order: sort?.order,
            query
        }))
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
            <Loading loading={loading}>
                {!isEmpty(data) && (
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
                        <CatalogDeleteConfirmation onSuccess={reloadCatalogs} />
                    </>
                )}
            </Loading>
            {!loading && isEmpty(data) && (
                <div className="h-full flex flex-col items-center justify-center">
                    <DoubleSidedImage
                        src="/img/others/img-2.png"
                        darkModeSrc="/img/others/img-2-dark.png"
                        alt="No se encontró ningún catálogo!"
                    />
                    <h3 className="mt-8">No se encontró ningún catálogo!</h3>
                </div>
            )}
        </>
    )
}

export default CatalogTable
