import { Link } from 'react-router-dom'
import Card from '@/components/ui/Card'
import type { DashboardSummary, PeriodStats } from '@/services/DashboardService'
import { STATUS_COLORS, STATUS_LABELS, STATUS_LINKS, formatCurrency, timeAgo } from '../utils'

type OperationSummaryProps = {
    summary: DashboardSummary
}

/** Ventas, número de pedidos y ticket promedio de un periodo */
const SalesCard = ({ title, stats }: { title: string; stats: PeriodStats }) => (
    <Card>
        <h6 className="text-gray-500 mb-2">{title}</h6>
        <h3 className="mb-1">{formatCurrency(stats.sales_total)}</h3>
        <p className="text-sm text-gray-500">
            {stats.orders_count} pedidos · {stats.completed_count} completados · ticket promedio{' '}
            {formatCurrency(stats.avg_ticket)}
        </p>
    </Card>
)

const Stars = ({ value }: { value: number }) => (
    <span className="text-amber-500">
        {'★'.repeat(Math.round(value))}
        <span className="text-gray-300">{'★'.repeat(5 - Math.round(value))}</span>
    </span>
)

/** Panel de operación: pedidos de hoy, pendientes, ventas y calificaciones */
const OperationSummary = ({ summary }: OperationSummaryProps) => {
    const { today, week, pending_orders, ratings } = summary

    return (
        <div className="flex flex-col gap-4">
            {/* Pedidos de hoy por estado: cada tarjeta lleva a la lista correspondiente */}
            <div>
                <h5 className="mb-3">Pedidos de hoy</h5>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
                    {Object.entries(STATUS_LABELS).map(([status, label]) => (
                        <Link
                            key={status}
                            to={STATUS_LINKS[status]}
                            className={`rounded-lg p-4 ${STATUS_COLORS[status]} hover:opacity-80`}
                        >
                            <div className="text-2xl font-bold">{today.orders_by_status[status] ?? 0}</div>
                            <div className="text-sm font-semibold">{label}</div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SalesCard title="Ventas de hoy" stats={today} />
                <SalesCard title="Ventas de los últimos 7 días" stats={week} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card
                    header="Pendientes de aceptar"
                    headerExtra={<Link to="/orders" className="text-primary text-sm">Ver órdenes</Link>}
                >
                    {pending_orders.length === 0 ? (
                        <p className="text-gray-500">No hay pedidos esperando. 🎉</p>
                    ) : (
                        <ul className="divide-y divide-gray-200 dark:divide-gray-600">
                            {pending_orders.map((order) => (
                                <li key={order._id} className="py-2 flex justify-between gap-2">
                                    <div>
                                        <div className="font-semibold">
                                            #{order.order_number} · {order.customer_name || 'Sin nombre'}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            {order.store_name} · {order.order_type === 'delivery' ? 'Entrega' : 'Recoger'}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-semibold">{formatCurrency(order.total)}</div>
                                        {/* El tiempo de espera ayuda a no dejar pedidos sin atender */}
                                        <div className="text-sm text-amber-600">{timeAgo(order.created_at)}</div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>

                <Card
                    header="Calificaciones"
                    headerExtra={<Link to="/order-ratings" className="text-primary text-sm">Ver todas</Link>}
                >
                    <div className="flex items-center gap-3 mb-3">
                        <h3>{ratings.count ? ratings.average.toFixed(1) : '—'}</h3>
                        <div>
                            <Stars value={ratings.average} />
                            <div className="text-sm text-gray-500">{ratings.count} reseñas</div>
                        </div>
                    </div>
                    <ul className="divide-y divide-gray-200 dark:divide-gray-600">
                        {ratings.latest.map((rating) => (
                            <li key={rating._id} className="py-2">
                                <div className="flex justify-between">
                                    <Stars value={rating.rating} />
                                    <span className="text-sm text-gray-500">{timeAgo(rating.created_at)}</span>
                                </div>
                                {rating.comment && <p className="mt-1">“{rating.comment}”</p>}
                                <p className="text-sm text-gray-500">
                                    {rating.customer_name} · {rating.store_name}
                                </p>
                            </li>
                        ))}
                    </ul>
                </Card>
            </div>
        </div>
    )
}

export default OperationSummary
