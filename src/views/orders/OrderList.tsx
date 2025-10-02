import AdaptableCard from "@/components/shared/AdaptableCard"
import OrderBoard from "./components/OrderBoard"
import { injectReducer } from "@/store"
import reducer, { getStores, useAppDispatch, setFilterData, useAppSelector } from "./store"
import OrderBoardTools from "./components/OrderBoardTools"
import useAuth from "@/utils/hooks/useAuth"
import { useEffect, useState } from "react"
import Dialog from '@/components/ui/Dialog'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

injectReducer('orderList', reducer)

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

const statusTranslations: Record<string, string> = {
    'pending': 'Pendiente',
    'accepted': 'Aceptada',
    'ready_to_pick_up': 'Lista para recoger',
    'completed': 'Finalizada',
    'cancelled': 'Cancelada',
    'rejected': 'Rechazada'
}

const statusColors: Record<string, string> = {
    'pending': 'bg-amber-100 text-amber-800',
    'accepted': 'bg-blue-100 text-blue-800',
    'ready_to_pick_up': 'bg-cyan-100 text-cyan-800',
    'completed': 'bg-green-100 text-green-800',
    'cancelled': 'bg-gray-100 text-gray-800',
    'rejected': 'bg-red-100 text-red-800'
}

const ProductList = () => {
    const { user } = useAuth();
    const { stores } = user;
    const dispatch = useAppDispatch()

    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
    const [showOrderDetail, setShowOrderDetail] = useState<boolean>(false)
    const filterData = useAppSelector((state) => state.orderList.data.filterData)

    useEffect(() => {
        fetchData()
    }, [])

    useEffect(() => {
        if (stores && stores.length === 1) {
            const storeId = stores[0];
            if (storeId && storeId !== filterData.store_id) {
                dispatch(setFilterData({ ...filterData, store_id: storeId }));
            }
        }
    }, [stores, dispatch, filterData]);

    const fetchData = () => {
        dispatch(getStores())
    }

    const handleOrderClick = (order: Order) => {
        setSelectedOrder(order)
        setShowOrderDetail(true)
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


    return (
        <AdaptableCard className="h-full" bodyClass="h-full">
            <div className="lg:flex items-center justify-between mb-4">
                <h3 className="mb-4 lg:mb-0">Órdenes</h3>
                <OrderBoardTools storesOfUser={stores} />
            </div>
            <OrderBoard onOrderClick={handleOrderClick} />
            <Dialog
                isOpen={showOrderDetail}
                onClose={() => setShowOrderDetail(false)}
                onRequestClose={() => setShowOrderDetail(false)}
                shouldCloseOnOverlayClick
                shouldCloseOnEsc
                width={800}
            >
                {selectedOrder && (
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-2xl font-bold">Orden #{selectedOrder.order_number}</h2>
                                <p className="text-gray-600">{formatDate(selectedOrder.created_at)}</p>
                            </div>
                            <div className="flex items-center gap-x-2">
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[selectedOrder.status] || 'bg-gray-100 text-gray-800'}`}>
                                    {statusTranslations[selectedOrder.status] || selectedOrder.status}
                                </span>
                                <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                                    {selectedOrder.order_type === 'pickup' ? 'Recoger en local' : 'Entrega a domicilio'}
                                </span>
                            </div>
                        </div>

                        <div className="mb-6">
                            <h3 className="font-semibold mb-2">Información del Cliente</h3>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <p><span className="font-medium">Nombre:</span> {selectedOrder.customer?.name || 'Sin nombre'}</p>
                                {selectedOrder.customer?.email && (
                                    <p><span className="font-medium">Email:</span> {selectedOrder.customer.email}</p>
                                )}
                                {selectedOrder.customer?.phone && (
                                    <p><span className="font-medium">Teléfono:</span> {selectedOrder.customer.phone}</p>
                                )}
                                <p><span className="font-medium">Tipo de orden:</span> {selectedOrder.order_type === 'pickup' ? 'Recoger en local' : 'Entrega a domicilio'}</p>
                                {selectedOrder.order_type === 'delivery' && selectedOrder.address && (
                                    <p><span className="font-medium">Dirección:</span> {selectedOrder.address.exactAddress}, {selectedOrder.address.city}</p>
                                )}
                                {selectedOrder.order_type === 'pickup' && selectedOrder.address && (
                                    <p><span className="font-medium">Dirección:</span> {selectedOrder.address.address}</p>
                                )}
                            </div>
                        </div>

                        {selectedOrder.status === 'rejected' && selectedOrder.rejection_reason && (
                            <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                                <h3 className="font-semibold mb-2 text-red-700">Razón de Rechazo</h3>
                                <p className="text-red-600">{selectedOrder.rejection_reason}</p>
                            </div>
                        )}

                        <div className="mb-6">
                            <h3 className="font-semibold mb-2">Detalle de Productos</h3>
                            <div className="space-y-3 max-h-60 overflow-y-auto p-1">
                                {selectedOrder.cart?.map((item, index) => (
                                    <div key={index} className="border border-gray-200 rounded-lg p-3">
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <h4 className="font-medium">{item.name}</h4>
                                                <p className="text-sm text-gray-600">Cantidad: {item.quantity}</p>
                                                {item.sides && item.sides.length > 0 && (
                                                    <div className="mt-2">
                                                        <p className="text-sm font-medium text-gray-700">Acompañantes:</p>
                                                        {item.sides.map((side: any, sideIndex: number) => (
                                                            <div key={sideIndex} className="ml-2">
                                                                <p className="text-sm text-gray-600">{side.name}:</p>
                                                                <ul className="ml-4 text-sm text-gray-500">
                                                                    {side.options?.map((option: any, optIndex: number) => (
                                                                        <li key={optIndex}>• {option.name} (x{option.quantity || 1})</li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="text-right">
                                                <p className="font-medium">{formatCurrency(item.price * item.quantity)}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {selectedOrder.coupon && (
                            <div className="mb-6">
                                <h3 className="font-semibold mb-2">Cupón Aplicado</h3>
                                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                                    <p><span className="font-medium">Código:</span> {selectedOrder.coupon.code}</p>
                                    <p><span className="font-medium">Descuento:</span> {formatCurrency(selectedOrder.coupon.discount_amount)}</p>
                                </div>
                            </div>
                        )}

                        {selectedOrder.notes && (
                            <div className="mb-6">
                                <h3 className="font-semibold mb-2">Notas</h3>
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <p className="text-gray-700">{selectedOrder.notes}</p>
                                </div>
                            </div>
                        )}

                        <div className="border-t pt-4">
                            <h3 className="font-semibold mb-3">Resumen de Pago</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span>Subtotal:</span>
                                    <span>{formatCurrency(selectedOrder.subtotal)}</span>
                                </div>
                                {selectedOrder.discount > 0 && (
                                    <div className="flex justify-between text-red-600">
                                        <span>Descuento:</span>
                                        <span>-{formatCurrency(selectedOrder.discount)}</span>
                                    </div>
                                )}
                                {selectedOrder.tax > 0 && (
                                    <div className="flex justify-between">
                                        <span>Impuestos:</span>
                                        <span>{formatCurrency(selectedOrder.tax)}</span>
                                    </div>
                                )}
                                {(selectedOrder.shipping_cost > 0 && selectedOrder.order_type === 'delivery') && (
                                    <div className="flex justify-between">
                                        <span>Costos de envío:</span>
                                        <span>{formatCurrency(selectedOrder.shipping_cost)}</span>
                                    </div>
                                )}
                                <hr className="my-2" />
                                <div className="flex justify-between text-lg font-bold">
                                    <span>Total:</span>
                                    <span>{formatCurrency(selectedOrder.total)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </Dialog>
        </AdaptableCard>
    )
}

export default ProductList
