type Props = {
    order: any
    onReject?: (id: string) => void
}

const OrderCard = ({ order, onReject }: Props) => {
    return (
        <div className="bg-white shadow-sm rounded-sm p-4 border border-gray-200">
            <div className="font-semibold text-lg mb-2">${order.amount}</div>
            <div className="text-sm text-gray-700 mb-1">
                Productos: {order.products.join(', ')}
            </div>
            <div className="text-sm text-gray-700 mb-1">
                Tipo de orden:{' '}
                {order.order_type === 'pickup'
                    ? 'Recoger en local'
                    : 'Entrega a domicilio'}
            </div>
            <div className="text-sm text-gray-700 mb-1">
                Cliente: {order.customerName}
            </div>
            {order.order_type === 'delivery' && order.address && (
                <div className="text-sm text-gray-700">
                    Dirección: {order.address.exactAddress}, {order.address.city}
                </div>
            )}
            {order.order_type === 'pickup' && order.address && (
                <div className="text-sm text-gray-700">
                    Dirección: {order.address.address}
                </div>
            )}

            {onReject && (
                <button
                    className="mt-2 text-red-600 text-sm underline"
                    onClick={() => onReject(order.id)}
                >
                    Rechazar
                </button>
            )}
        </div>
    )
}

export default OrderCard
