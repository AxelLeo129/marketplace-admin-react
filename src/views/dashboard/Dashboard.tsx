import { useEffect, useState } from 'react'
import Select from '@/components/ui/Select'
import Skeleton from '@/components/ui/Skeleton'
import { useAppSelector } from '@/store'
import { DEV_ADMIN, STORES_ADMIN } from '@/constants/roles.constant'
import { apiGetDashboardSummary, type DashboardSummary } from '@/services/DashboardService'
import QuickLinks from './components/QuickLinks'
import OperationSummary from './components/OperationSummary'
import SystemSummaryCard from './components/SystemSummaryCard'

type StoreOption = { _id: string; name: string }

const ALL_STORES: StoreOption = { _id: '', name: 'Todas mis tiendas' }

/**
 * Página de inicio del admin.
 * - Todos: accesos rápidos a las secciones de su rol.
 * - Quien administra tiendas: resumen de operación (pedidos, ventas, calificaciones).
 * - dev-admin: además, datos generales del sistema.
 */
const Dashboard = () => {
    const { first_name, authority = [], stores = [] } = useAppSelector((state) => state.auth.user)
    const managesStores = authority.some((role) => [DEV_ADMIN, STORES_ADMIN].includes(role)) || stores.length > 0

    const [summary, setSummary] = useState<DashboardSummary | null>(null)
    const [storeId, setStoreId] = useState('')
    const [loading, setLoading] = useState(managesStores)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!managesStores) return
        setLoading(true)
        setError('')
        apiGetDashboardSummary(storeId)
            .then((response) => setSummary(response.data.result))
            .catch(() => setError('No se pudo cargar el resumen. Intenta recargar la página.'))
            .finally(() => setLoading(false))
    }, [managesStores, storeId])

    // El filtro solo tiene sentido si el usuario ve más de una tienda
    const storeOptions = summary && summary.stores.length > 1 ? [ALL_STORES, ...summary.stores] : []

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h3>Hola{first_name ? `, ${first_name}` : ''} 👋</h3>
                {storeOptions.length > 0 && (
                    <Select<StoreOption>
                        className="min-w-60"
                        options={storeOptions}
                        value={storeOptions.find((store) => store._id === storeId)}
                        getOptionLabel={(store) => store.name}
                        getOptionValue={(store) => store._id}
                        onChange={(store) => setStoreId(store?._id || '')}
                    />
                )}
            </div>

            <QuickLinks />

            {loading && !summary && <Skeleton height={300} />}
            {error && <p className="text-red-500">{error}</p>}
            {summary && <OperationSummary summary={summary} />}
            {summary?.system && <SystemSummaryCard system={summary.system} />}
        </div>
    )
}

export default Dashboard
