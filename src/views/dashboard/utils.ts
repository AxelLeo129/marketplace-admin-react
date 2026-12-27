import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'

/** Nombre en español de cada estado de pedido */
export const STATUS_LABELS: Record<string, string> = {
    pending: 'Pendientes',
    accepted: 'Aceptados',
    ready_to_pick_up: 'Listos para recoger',
    completed: 'Completados',
    cancelled: 'Cancelados',
    rejected: 'Rechazados',
}

/** Color de la tarjeta de cada estado (mismos que el tablero de órdenes) */
export const STATUS_COLORS: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    accepted: 'bg-blue-100 text-blue-800',
    ready_to_pick_up: 'bg-cyan-100 text-cyan-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-gray-100 text-gray-800',
    rejected: 'bg-red-100 text-red-800',
}

/** Los pedidos en curso se ven en /orders; los terminados, en el historial */
export const STATUS_LINKS: Record<string, string> = {
    pending: '/orders',
    accepted: '/orders',
    ready_to_pick_up: '/orders',
    completed: '/order-history',
    cancelled: '/order-history',
    rejected: '/order-history',
}

export const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('es-PA', {
        style: 'currency',
        currency: 'USD',
        currencyDisplay: 'narrowSymbol',
        minimumFractionDigits: 2,
    }).format(amount)

/** "hace 12 minutos" */
export const timeAgo = (isoDate: string) =>
    formatDistanceToNow(new Date(isoDate), { addSuffix: true, locale: es })
