import { useState, useEffect } from 'react'
import AdaptableCard from "@/components/shared/AdaptableCard"
import Button from '@/components/ui/Button'
import Select from '@/components/ui/Select'
import DatePicker from '@/components/ui/DatePicker'
import Input from '@/components/ui/Input'
import Pagination from '@/components/ui/Pagination'
import Loading from '@/components/shared/Loading'
import { apiGetOrdersCompleted } from '@/services/OrdersService'
import { apiGetStores } from '@/services/StoresService'
import useAuth from '@/utils/hooks/useAuth'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { HiOutlineSearch, HiOutlineEye } from 'react-icons/hi'
import { getStores } from '../store/ordersListSlice'
import { useAppDispatch } from '../store'

type Order = {
    _id: string
    order_number: string
    created_at: string
    customer: {
        name: string
        email?: string
        phone?: string
    }
    address?: {
        exactAddress?: string
        city?: string
        address?: string
    }
    status: string
    order_type: 'delivery' | 'pickup'
    total: number
    subtotal: number
    discount: number
    tax: number
    shipping_cost: number
    cart: any[]
    coupon?: {
        code: string
        discount_amount: number
    }
    notes?: string
    rejection_reason?: string
}

type Store = {
    _id: string
    name: string
}

const statusTranslations: Record<string, string> = {
    'completed': 'Finalizada',
    'cancelled': 'Cancelada',
    'rejected': 'Rechazada'
}

const statusColors: Record<string, string> = {
    'completed': 'bg-green-100 text-green-800',
    'cancelled': 'bg-gray-100 text-gray-800',
    'rejected': 'bg-red-100 text-red-800'
}

const OrderHistory = () => {
    const { user } = useAuth()
    const userStores = user?.stores || []
    const dispatch = useAppDispatch()
    useEffect(() => {
        fetchData()
    }, [])
    const fetchData = () => {
        dispatch(getStores())
    }
    const [selectedStore, setSelectedStore] = useState<string>(userStores.length === 1 ? userStores[0] : '')
    const [startDate, setStartDate] = useState<Date>(new Date(new Date().getFullYear(), new Date().getMonth(), 1))
    const [endDate, setEndDate] = useState<Date>(new Date())
    const [searchQuery, setSearchQuery] = useState<string>('')

    const [orders, setOrders] = useState<Order[]>([])
    const [allStores, setAllStores] = useState<Store[]>([])
    const [userStoresList, setUserStoresList] = useState<Store[]>([])
    const [loading, setLoading] = useState<boolean>(false)
    const [totalPages, setTotalPages] = useState<number>(0)
    const [currentPage, setCurrentPage] = useState<number>(1)
    const [pageSize] = useState<number>(12)

    useEffect(() => {
        fetchStores()
    }, [])

    useEffect(() => {
        if (selectedStore) {
            fetchOrders()
        }
    }, [selectedStore, startDate, endDate, currentPage])

    const fetchStores = async () => {
        try {
            const response = await apiGetStores({ pageIndex: 1, pageSize: 1000, query: '' })
            const allStoresData = (response.data as any).result.items || []
            setAllStores(allStoresData)

            const filteredStores = allStoresData.filter((store: Store) => userStores.includes(store._id))
            setUserStoresList(filteredStores)

            if (filteredStores.length === 1) {
                setSelectedStore(filteredStores[0]._id)
            }

        } catch (error) {
            console.error('Error fetching stores:', error)
        }
    }

    const fetchOrders = async () => {
        if (!selectedStore) return

        setLoading(true)
        try {
            const response = await apiGetOrdersCompleted({
                store_id: selectedStore,
                pageIndex: currentPage,
                pageSize: pageSize,
                start_date: startDate.toISOString(),
                end_date: endDate.toISOString(),
                query: searchQuery
            })

            const result = (response.data as any).result
            const filteredOrders = (result.items || []).filter((order: any) =>
                ['completed', 'cancelled', 'rejected'].includes(order.status)
            )
            setOrders(filteredOrders)
            setTotalPages(result.total_pages || 0)
        } catch (error) {
            console.error('Error fetching orders:', error)
            setOrders([])
        } finally {
            setLoading(false)
        }
    }

    const handleStartDateChange = (date: Date | null) => {
        if (date) {
            setStartDate(date)
        }
    }

    const handleEndDateChange = (date: Date | null) => {
        if (date) {
            setEndDate(date)
        }
    }

    const handleSearch = () => {
        setCurrentPage(1)
        fetchOrders()
    }

    const handleOrderClick = (order: Order) => {
        window.open(`/order/detail/${order._id}`, '_blank')
    }

    const formatDate = (dateString: string) => {
        return format(new Date(dateString), 'dd/MM/yyyy HH:mm', { locale: es })
    }

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('es-PA', {
            style: 'currency',
            currency: 'USD',
            currencyDisplay: 'narrowSymbol',
            minimumFractionDigits: 2
        }).format(amount)
    }



    const getProductDescription = (cart: any[]) => {
        if (!cart || cart.length === 0) return 'Sin productos'

        return cart.map(item => {
            let description = `${item.name} (x${item.quantity})`

            if (item.sides && item.sides.length > 0) {
                const sidesText = item.sides.flatMap((side: any) =>
                    (side.options || []).map((opt: any) => opt.name)
                ).join(', ')
                if (sidesText) {
                    description += ` + ${sidesText}`
                }
            }

            return description
        }).join(', ')
    }

    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="mb-6">
                <h3 className="text-xl font-semibold mb-4">Historial de Órdenes</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Tienda</label>
                        <Select
                            value={userStoresList.find(store => store._id === selectedStore)}
                            onChange={(option: any) => setSelectedStore(option?._id || '')}
                            options={userStoresList}
                            getOptionLabel={(option: any) => option.name}
                            getOptionValue={(option: any) => option._id}
                            placeholder="Seleccionar tienda"
                            isDisabled={userStores.length === 1}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Fecha Inicio</label>
                        <DatePicker
                            value={startDate}
                            onChange={handleStartDateChange}
                            maxDate={endDate}
                            locale="es"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Fecha Fin</label>
                        <DatePicker
                            value={endDate}
                            onChange={handleEndDateChange}
                            minDate={startDate}
                            locale="es"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Buscar</label>
                        <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="No. orden, cliente..."
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        />
                    </div>

                    <div className="flex items-end">
                        <Button
                            variant="solid"
                            onClick={handleSearch}
                            icon={<HiOutlineSearch />}
                            disabled={!selectedStore}
                            className="w-full"
                        >
                            Buscar
                        </Button>
                    </div>
                </div>
            </div>

            <Loading loading={loading}>
                {orders.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        {!selectedStore ? 'Selecciona una tienda para ver las órdenes' : 'No se encontraron órdenes'}
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                            {orders.map((order) => (
                                <div
                                    key={order._id}
                                    className="bg-white border border-gray-200 rounded-lg p-4 shadow-xs hover:shadow-md transition-shadow cursor-pointer"
                                    onClick={() => handleOrderClick(order)}
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <h4 className="font-semibold text-lg">#{order.order_number}</h4>
                                            <p className="text-sm text-gray-600">{formatDate(order.created_at)}</p>
                                        </div>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                                            {statusTranslations[order.status] || order.status}
                                        </span>
                                    </div>

                                    <div className="space-y-2 mb-3">
                                        <div>
                                            <span className="text-sm font-medium text-gray-700">Cliente: </span>
                                            <span className="text-sm text-gray-600">{order.customer?.name || 'Sin nombre'}</span>
                                        </div>

                                        <div>
                                            <span className="text-sm font-medium text-gray-700">Tipo de orden: </span>
                                            <span className="text-sm text-gray-600">{order.order_type === 'pickup' ? 'Recoger en local' : 'Entrega a domicilio'}</span>
                                        </div>

                                        {order.order_type === 'delivery' && order.address && (
                                            <div>
                                                <span className="text-sm font-medium text-gray-700">Dirección: </span>
                                                <span className="text-sm text-gray-600">{order.address.exactAddress}, {order.address.city}</span>
                                            </div>
                                        )}

                                        {order.order_type === 'pickup' && order.address && (
                                            <div>
                                                <span className="text-sm font-medium text-gray-700">Dirección de recojo: </span>
                                                <span className="text-sm text-gray-600">{order.address.address}</span>
                                            </div>
                                        )}

                                        {order.status === 'rejected' && order.rejection_reason && (
                                            <div className="bg-red-50 p-2 rounded-sm">
                                                <span className="text-sm font-medium text-red-700">Razón: </span>
                                                <span className="text-sm text-red-600">{order.rejection_reason}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                                        <span className="text-lg font-bold text-green-600">{formatCurrency(order.total)}</span>
                                        <Button size="sm" variant="plain" icon={<HiOutlineEye />}>
                                            Ver Detalle
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <div className="flex justify-center">
                                <Pagination
                                    total={totalPages * pageSize}
                                    currentPage={currentPage}
                                    pageSize={pageSize}
                                    onChange={(page) => setCurrentPage(page)}
                                />
                            </div>
                        )}
                    </>
                )}
            </Loading>

        </AdaptableCard>
    )
}

export default OrderHistory