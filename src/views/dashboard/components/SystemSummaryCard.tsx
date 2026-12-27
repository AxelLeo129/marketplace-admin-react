import { Link } from 'react-router-dom'
import Card from '@/components/ui/Card'
import type { SystemSummary } from '@/services/DashboardService'

type SystemSummaryCardProps = {
    system: SystemSummary
}

/** Datos generales del sistema (solo dev-admin) */
const SystemSummaryCard = ({ system }: SystemSummaryCardProps) => {
    const stats = [
        { label: 'Usuarios nuevos (7 días)', value: system.new_users_week, to: '/users' },
        { label: 'Tiendas activas', value: system.stores_enabled, to: '/stores' },
        { label: 'Tiendas desactivadas', value: system.stores_disabled, to: '/stores' },
        { label: 'Cupones vigentes', value: system.active_coupons.length, to: '/coupons' },
    ]

    return (
        <Card header="Sistema">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                {stats.map((stat) => (
                    <Link
                        key={stat.label}
                        to={stat.to}
                        className="rounded-lg p-4 border border-gray-200 dark:border-gray-600 hover:border-primary"
                    >
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-sm text-gray-500">{stat.label}</div>
                    </Link>
                ))}
            </div>

            {system.active_coupons.length > 0 && (
                <>
                    <h6 className="mb-2">Cupones vigentes</h6>
                    <ul className="divide-y divide-gray-200 dark:divide-gray-600">
                        {system.active_coupons.map((coupon) => (
                            <li key={coupon._id} className="py-2 flex justify-between">
                                <span className="font-semibold">{coupon.code}</span>
                                <span className="text-sm text-gray-500">
                                    {coupon.max_uses ?? 'Sin límite de'} usos disponibles · vence{' '}
                                    {new Date(coupon.end_date).toLocaleDateString('es')}
                                </span>
                            </li>
                        ))}
                    </ul>
                </>
            )}

            <div className="flex flex-wrap gap-2 mt-4">
                <Link to="/stores/store-new" className="text-primary text-sm font-semibold">+ Crear tienda</Link>
                <Link to="/coupons/coupon-new" className="text-primary text-sm font-semibold">+ Crear cupón</Link>
                <Link to="/roles" className="text-primary text-sm font-semibold">Gestionar roles</Link>
            </div>
        </Card>
    )
}

export default SystemSummaryCard
