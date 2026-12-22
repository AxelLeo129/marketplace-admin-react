import { useEffect, useMemo, useRef } from 'react'
import DataTable from '@/components/shared/DataTable'
import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
// import { FiPackage } from 'react-icons/fi'
// import {
//     getProducts,
//     setTableData,
//     toggleDeleteConfirmation,
//     useAppDispatch,
//     useAppSelector,
//     Product,
//     setSelectedProduct,
// } from '../store'
import useThemeClass from '@/utils/hooks/useThemeClass'
import { useNavigate } from 'react-router-dom'
import cloneDeep from 'lodash/cloneDeep'
import type {
    DataTableResetHandle,
    OnSortParam,
    ColumnDef,
} from '@/components/shared/DataTable'
//import ProductDeleteConfirmation from './ProductDeleteConfirmation'
import { PRODUCTS } from '@/constants/pages.constant'
import useAuth from '@/utils/hooks/useAuth'
import Badge from '@/components/ui/Badge'
import { useAppDispatch, useAppSelector } from '../../store'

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
        navigate(`/products/product-edit/${row._id}`)
    }

    const onDelete = () => {
        //dispatch(toggleDeleteConfirmation(true))
        //dispatch(setSelectedProduct(row._id))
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

const SideTable = () => {
    const { user } = useAuth()
    const canEdit = user?.pages?.some(page => page.name === PRODUCTS && (page.resources.all === 'all' || page.resources.update === true)) ?? false;
    const canDelete = user?.pages?.some(page => page.name === PRODUCTS && (page.resources.all === 'all' || page.resources.delete === true)) ?? false;
    const tableRef = useRef<DataTableResetHandle>(null)

    const dispatch = useAppDispatch()

    const { sides } = useAppSelector(
        (state) => state.productEdit.data.productData
    )

    // const { pageIndex, pageSize, sort, query, total } = useAppSelector(
    //     (state) => state.productList.data.tableData
    // )

    // const filterData = useAppSelector(
    //     (state) => state.productList.data.filterData
    // )

    // const loading = useAppSelector(
    //     (state) => state.productList.data.loading
    // )

    // const data = useAppSelector(
    //     (state) => state.productList.data.productList
    // )

    useEffect(() => {
        fetchData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // useEffect(() => {
    //     if (tableRef) {
    //         tableRef.current?.resetSorting()
    //     }
    // }, [filterData])

    // const tableData = useMemo(
    //     () => ({ pageIndex, pageSize, sort, query, total }),
    //     [pageIndex, pageSize, sort, query, total]
    // )

    const fetchData = () => {
        //dispatch(getProducts({ pageIndex, pageSize, sort, query, filterData }))
    }

    const columns: ColumnDef<any>[] = useMemo(
        () => [
            // {
            //     header: 'Imagen',
            //     accessorKey: 'thumbnail',
            //     cell: ({ row }) => <img src={row.original.thumbnail} alt={row.original.name} className="w-12 h-12 object-cover rounded-sm" />,
            // },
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
            // {
            //     header: 'Precio',
            //     accessorKey: 'price',
            //     sortable: true,
            //     cell: ({ row }) => {
            //         const { price, has_offer, sale_price } = row.original;
            //         return (
            //             <div>
            //                 {has_offer ? (
            //                     <>
            //                         <span className="line-through text-gray-500">${(price || 0).toFixed(2)}</span>
            //                         <span className="text-red-500 font-bold ml-2">${(sale_price || 0).toFixed(2)}</span>
            //                     </>
            //                 ) : (
            //                     <span>${(price || 0).toFixed(2)}</span>
            //                 )}
            //             </div>
            //         );
            //     },
            // },
            // {
            //     header: 'Estado',
            //     accessorKey: 'enabled',
            //     cell: (props) => {
            //         const { enabled } = props.row.original
            //         const enabledConverted: number = enabled ? 1 : 0
            //         return (
            //             <div className="flex items-center gap-2">
            //                 <Badge
            //                     className={
            //                         inventoryStatusColor[enabledConverted].dotClass
            //                     }
            //                 />
            //                 <span
            //                     className={`capitalize font-semibold ${inventoryStatusColor[enabledConverted].textClass}`}
            //                 >
            //                     {inventoryStatusColor[enabledConverted].label}
            //                 </span>
            //             </div>
            //         )
            //     },
            // },
            // {
            //     header: 'Acciones',
            //     id: 'action',
            //     cell: (props) => <ActionColumn row={props.row.original} canEdit={canEdit} canDelete={canDelete} />,
            // },
        ],
        []
    )

    // const onPaginationChange = (page: number) => {
    //     const newTableData = cloneDeep(tableData)
    //     newTableData.pageIndex = page
    //     dispatch(setTableData(newTableData))
    // }

    // const onSelectChange = (value: number) => {
    //     const newTableData = cloneDeep(tableData)
    //     newTableData.pageSize = Number(value)
    //     newTableData.pageIndex = 1
    //     dispatch(setTableData(newTableData))
    // }

    // const onSort = (sort: OnSortParam) => {
    //     const newTableData = cloneDeep(tableData)
    //     newTableData.sort = sort
    //     dispatch(setTableData(newTableData))
    // }

    return (
        <>
            <DataTable
                ref={tableRef}
                columns={columns}
                data={sides}
                skeletonAvatarColumns={[0]}
                skeletonAvatarProps={{ className: 'rounded-md' }}
                hasPagination={false}
                //loading={loading}
                // pagingData={{
                //     total: tableData.total as number,
                //     pageIndex: tableData.pageIndex as number,
                //     pageSize: tableData.pageSize as number,
                // }}
                //onPaginationChange={onPaginationChange}
                //onSelectChange={onSelectChange}
            //onSort={onSort}
            />
            {/* <ProductDeleteConfirmation /> */}
        </>
    )
}

export default SideTable
