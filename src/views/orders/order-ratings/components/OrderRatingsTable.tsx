import { useEffect, useMemo, useRef } from 'react'
import Badge from '@/components/ui/Badge'
import DataTable from '@/components/shared/DataTable'
import {
    getOrdersRatings,
    setTableData,
    useAppDispatch,
    useAppSelector,
} from '../store'
import cloneDeep from 'lodash/cloneDeep'
import type {
    DataTableResetHandle,
    OnSortParam,
    ColumnDef,
} from '@/components/shared/DataTable'
import useAuth from '@/utils/hooks/useAuth'
import { PAGES } from '@/constants/pages.constant'
import { Link } from 'react-router-dom'
import { HiOutlineEye } from 'react-icons/hi'

type Customer = {
    first_name: string
    last_name: string
    phone: string
    email: string
}

type OrderRating = {
    _id: string
    order_id: string
    customer: Customer
    rating: number
    comment: string
}

const OrderRatingsTable = () => {
    const { user } = useAuth()
    const tableRef = useRef<DataTableResetHandle>(null)

    const dispatch = useAppDispatch()

    const { pageIndex, pageSize, sort, query, total } = useAppSelector(
        (state) => state.orderRatingsList.data.tableData
    )

    const filterData = useAppSelector(
        (state) => state.orderRatingsList.data.filterData
    )

    const loading = useAppSelector(
        (state) => state.orderRatingsList.data.loading
    )

    const data = useAppSelector(
        (state) => state.orderRatingsList.data.orderRatingList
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

        dispatch(getOrdersRatings({ pageIndex, pageSize, sort, query, filterData }))
    }

    const columns: ColumnDef<OrderRating>[] = useMemo(
        () => [
            {
                header: 'No. Orden',
                accessorKey: 'order_id',
                cell: (props) => {
                    const row = props.row.original
                    return (
                        <Link to={`/order/detail/${row.order_id}`} target="_blank" className="flex items-center text-blue-600 hover:underline">
                            Ver orden
                            <HiOutlineEye className="ml-2" />
                        </Link>
                    )
                },
            },
            {
                header: 'Cliente',
                accessorKey: 'customer',
                cell: (props) => {
                    const customer = props.row.original.customer
                    return (
                        <div>
                            <p>{customer.first_name} {customer.last_name}</p>
                            <p className="text-sm text-gray-500">{customer.phone}</p>
                            <p className="text-sm text-gray-500">{customer.email}</p>
                        </div>
                    )
                },
            },
            {
                header: 'Rating',
                accessorKey: 'rating',
                sortable: true,
            },
            {
                header: 'Comentario',
                accessorKey: 'comment',
                sortable: true,
            }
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
            {/* <PageDeleteConfirmation /> */}
        </>
    )
}

export default OrderRatingsTable
