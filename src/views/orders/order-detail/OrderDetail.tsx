import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '@/components/shared/Loading'
import { apiGetOrderById } from '@/services/OrdersService'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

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
    store?: {
        name: string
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

const OrderDetail = () => {
    const { orderId } = useParams()
    const [order, setOrder] = useState<Order | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (orderId) {
            fetchOrder(orderId)
        }
    }, [orderId])

    const fetchOrder = async (id: string) => {
        setLoading(true)
        try {
            const response = await apiGetOrderById<any>(id)
            setOrder(response.data.result)
        } catch (error) {
            console.error('Error fetching order:', error)
        } finally {
            setLoading(false)
        }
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

    if (loading) {
        return <Loading loading={true} />
    }

    if (!order) {
        return <div>Orden no encontrada</div>
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-2xl font-bold">Orden #{order.order_number}</h2>
                    <p className="text-gray-600">{formatDate(order.created_at)}</p>
                </div>
                <div className="flex items-center gap-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                        {statusTranslations[order.status] || order.status}
                    </span>
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                        {order.order_type === 'pickup' ? 'Recoger en local' : 'Entrega a domicilio'}
                    </span>
                </div>
            </div>

            {order.store && (
                <div className="mb-6">
                    <h3 className="font-semibold mb-2">Tienda</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <p><span className="font-medium">Nombre:</span> {order.store.name}</p>
                    </div>
                </div>
            )}
            
            <div className="mb-6">
                <h3 className="font-semibold mb-2">Información del Cliente</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                    <p><span className="font-medium">Nombre:</span> {order.customer?.name || 'Sin nombre'}</p>
                    {order.customer?.email && (
                        <p><span className="font-medium">Email:</span> {order.customer.email}</p>
                    )}
                    {order.customer?.phone && (
                        <p><span className="font-medium">Teléfono:</span> {order.customer.phone}</p>
                    )}
                    <p><span className="font-medium">Tipo de orden:</span> {order.order_type === 'pickup' ? 'Recoger en local' : 'Entrega a domicilio'}</p>
                    {order.order_type === 'delivery' && order.address && (
                        <p><span className="font-medium">Dirección:</span> {order.address.exactAddress}, {order.address.city}</p>
                    )}
                    {order.order_type === 'pickup' && order.address && (
                        <p><span className="font-medium">Dirección:</span> {order.address.address}</p>
                    )}
                </div>
            </div>
            
            {order.status === 'rejected' && order.rejection_reason && (
                <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                    <h3 className="font-semibold mb-2 text-red-700">Razón de Rechazo</h3>
                    <p className="text-red-600">{order.rejection_reason}</p>
                </div>
            )}
            
            <div className="mb-6">
                <h3 className="font-semibold mb-2">Detalle de Productos</h3>
                <div className="space-y-3">
                    {order.cart?.map((item, index) => (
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
            
            {order.coupon && (
                <div className="mb-6">
                    <h3 className="font-semibold mb-2">Cupón Aplicado</h3>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <p><span className="font-medium">Código:</span> {order.coupon.code}</p>
                        <p><span className="font-medium">Descuento:</span> {formatCurrency(order.coupon.discount_amount)}</p>
                    </div>
                </div>
            )}
            
            {order.notes && (
                <div className="mb-6">
                    <h3 className="font-semibold mb-2">Notas</h3>
                    <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-gray-700">{order.notes}</p>
                    </div>
                </div>
            )}
            
            <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Resumen de Pago</h3>
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>{formatCurrency(order.subtotal)}</span>
                    </div>
                    {order.discount > 0 && (
                        <div className="flex justify-between text-red-600">
                            <span>Descuento:</span>
                            <span>-{formatCurrency(order.discount)}</span>
                        </div>
                    )}
                    {order.tax > 0 && (
                        <div className="flex justify-between">
                            <span>Impuestos:</span>
                            <span>{formatCurrency(order.tax)}</span>
                        </div>
                    )}
                    {(order.shipping_cost > 0 && order.order_type === 'delivery') && (
                        <div className="flex justify-between">
                            <span>Costos de envío:</span>
                            <span>{formatCurrency(order.shipping_cost)}</span>
                        </div>
                    )}
                    <hr className="my-2" />
                    <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span>{formatCurrency(order.total)}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OrderDetail