import { useEffect, useRef, useState } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
    DragStartEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
} from '@dnd-kit/sortable';
import { getOrdersInProgress, getOrdersCompleted, updateOrderStatus, useAppDispatch, useAppSelector } from '../store';
import useAuth from '@/utils/hooks/useAuth';
import OrderBoardColumn from './OrderBoardColumn';
import OrderBoardSortableItem from './OrderBoardSortableItem';
import { DragOverlay } from '@dnd-kit/core';
import { defaultDropAnimationSideEffects } from '@dnd-kit/core';
import toast from '@/components/ui/toast';
import Notification from '@/components/ui/Notification'
import { generateOrderPdf } from '@/utils/pdfGenerator';
import { onMessage } from 'firebase/messaging';
import { messaging } from '@/firebase';
import Button from '@/components/ui/Button';
import { HiOutlineEye } from 'react-icons/hi';

const ORDER_STATUS = {
    PENDING: 'pending',
    ACCEPTED: 'accepted',
    READY: 'ready_to_pick_up',
    COMPLETED: 'completed'
} as const;

const statusMap = {
    [ORDER_STATUS.PENDING]: 'Pendientes',
    [ORDER_STATUS.ACCEPTED]: 'Aceptadas',
    [ORDER_STATUS.READY]: 'Listas para entrega',
    [ORDER_STATUS.COMPLETED]: 'Completadas(de hoy)',
};

const statusColors = {
    [ORDER_STATUS.PENDING]: 'bg-yellow-100 border-yellow-300',
    [ORDER_STATUS.ACCEPTED]: 'bg-blue-100 border-blue-300',
    [ORDER_STATUS.READY]: 'bg-green-100 border-green-300',
    [ORDER_STATUS.COMPLETED]: 'bg-gray-100 border-gray-300',
};

const statusOrder = [
    ORDER_STATUS.PENDING,
    ORDER_STATUS.ACCEPTED,
    ORDER_STATUS.READY,
    ORDER_STATUS.COMPLETED,
];

interface OrderBoardProps {
    onOrderClick: (order: any) => void;
}

const OrderBoard = ({ onOrderClick }: OrderBoardProps) => {
    const { user } = useAuth();
    const { stores } = user;
    const dispatch = useAppDispatch();
    const [orders, setOrders] = useState<any[]>([]);
    const [activeId, setActiveId] = useState<string | null>(null);
    const [activeOrder, setActiveOrder] = useState<any | null>(null);
    const [rejectModal, setRejectModal] = useState({
        isOpen: false,
        orderId: '',
        reason: '',
    });
    const [isLoading, setIsLoading] = useState(true);
    const notificationListenerSet = useRef(false);

    const { pageIndex, pageSize, sort, query } = useAppSelector(
        (state) => state.orderList.data.tableData
    );
    const filterData = useAppSelector((state) => state.orderList.data.filterData);
    const loading = useAppSelector((state) => state.orderList.data.loading);
    const reduxOrders = useAppSelector((state) => state.orderList.data.orderList);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
                filter: (event: any) => {
                    const target = event.target as HTMLElement;
                    return !target.hasAttribute('data-no-drag');
                },
            },
        }),
        useSensor(KeyboardSensor)

    );

    const handleDownloadTicket = (order: any) => {
        const ticketData = {
            order_number: order?.order_number || '',
            created_at: order?.created_at || new Date().toISOString(),
            customer: {
                name: order?.customer?.name || 'Cliente'
            },
            table: order?.table_number || '1',
            cart: (order?.cart || []).map((item: any) => ({
                name: item?.name || '',
                quantity: item?.quantity || 1,
                options: (item?.sides || []).flatMap((side: any) =>
                    (side?.options || []).map((opt: any) => ({ name: opt?.name || '', quantity: opt.quantity || 1 }))
                )
            })),
            notes: order?.notes || ''
        };

        generateOrderPdf(ticketData);
    };


    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            await fetchData();
            setIsLoading(false);
        };
        loadData();
    }, [pageIndex, pageSize, sort?.key, sort?.order, filterData]);

    useEffect(() => {
        if (reduxOrders) {
            const combinedOrders = [...reduxOrders];

            const sortedOrders = combinedOrders
                .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                .map(order => ({
                    ...order,
                    id: order._id,
                    status: order.status || ORDER_STATUS.PENDING
                }));

            setOrders(sortedOrders);
        }
    }, [reduxOrders]);

    const fetchData = async () => {
        const storeId = filterData?.store_id;

        if (!storeId) {
            setOrders([]);
            return;
        }

        try {
            await dispatch(getOrdersInProgress({
                pageIndex,
                pageSize,
                sort,
                query,
                filterData: {
                    ...filterData,
                    status: { $ne: 'rejected' }
                },
                store_id: storeId
            }));

            await dispatch(getOrdersCompleted({
                pageIndex,
                pageSize,
                sort,
                query,
                filterData: {
                    ...filterData,
                    status: { $ne: 'rejected' }
                },
                store_id: storeId
            }));
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const handleDragStart = (event: DragStartEvent) => {
        const { id } = event.active;
        setActiveId(String(id));
        const order = orders.find((o) => o.id === id);
        if (order) setActiveOrder(order);
        document.body.style.cursor = 'grabbing';
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);
        document.body.style.cursor = '';

        if (!over || active.id === over.id) {
            return;
        }

        const activeStatus = active.data.current?.status;
        const overStatus = over.data.current?.status;

        if (activeStatus && overStatus) {
            const currentIndex = statusOrder.indexOf(activeStatus);
            const targetIndex = statusOrder.indexOf(overStatus);

            if (targetIndex < currentIndex) {
                console.warn('No se puede mover una orden a un estado anterior');
                return;
            }
        }

        if (activeStatus !== overStatus) {
            const newStatus = overStatus;
            const updatedOrders = orders.map(order => {
                if (order.id === active.id) {
                    return { ...order, status: newStatus };
                }
                return order;
            });

            setOrders(updatedOrders);
            try {
                await updateOrderStatus(String(active.id), newStatus);
                await fetchData();
            } catch (error) {
                console.error('Error al actualizar el estado:', error);
                fetchData();
            }
            return;
        }

        const oldIndex = orders.findIndex(order => order.id === active.id);
        const newIndex = orders.findIndex(order => order.id === over.id);
        setOrders(arrayMove(orders, oldIndex, newIndex));
    };

    const handleRejectOrder = (e: React.MouseEvent, orderId: string) => {
        e.preventDefault();
        e.stopPropagation();
        setRejectModal({
            isOpen: true,
            orderId,
            reason: '',
        });
    };

    const confirmReject = async () => {
        if (!rejectModal.reason.trim()) {
            alert('Por favor ingresa la razón del rechazo');
            return;
        }

        try {
            await updateOrderStatus(rejectModal.orderId, 'rejected', rejectModal.reason);
            setRejectModal({ isOpen: false, orderId: '', reason: '' });
            await fetchData();
        } catch (error) {
            console.error('Error al rechazar la orden:', error);
        }
    };

    const getProductDescription = (order: any) => {
        if (!order.cart || order.cart.length === 0) return 'Sin productos';

        return order.cart.map((item: any) => {
            let description = `${item.name} (x${item.quantity})`;

            if (item.sides && item.sides.length > 0) {
                item.sides.forEach((side: any) => {
                    if (side.options && side.options.length > 0) {
                        description += ` + ${side.options.map((opt: any) => opt.name).join(', ')}`;
                    }
                });
            }

            return description;
        }).join(', ');
    };

    const formatDate = (dateString: string) => {
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleString('es-GT', options);
    };

    if (isLoading || loading) {
        return <div className="flex justify-center items-center h-full">Cargando órdenes...</div>;
    }

    const dropAnimationConfig = {
        sideEffects: defaultDropAnimationSideEffects({
            styles: {
                active: {
                    opacity: '0.5',
                },
            },
        }),
    };

    return (
        <div className="flex flex-col h-full p-4 bg-gray-50 relative">
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                modifiers={[]}
            >
                <div className={`flex gap-4 pb-4 h-full w-full p-4 bg-gray-50  ${activeId ? 'overflow-x-hidden' : 'overflow-x-auto'}`} style={{ position: 'relative', zIndex: 1 }}>
                    {Object.values(ORDER_STATUS)
                        .map((status) => {
                            const filteredOrders = orders.filter(order => order.status === status);
                            return (
                                <OrderBoardColumn
                                    key={status}
                                    id={status}
                                    title={statusMap[status]}
                                    count={filteredOrders.length}
                                    className={`${statusColors[status]} min-w-[320px] flex-1 max-h-[calc(100vh-180px)] ${activeId ? 'overflow-hidden' : 'overflow-y-auto'}`}
                                >
                                    <SortableContext items={filteredOrders.map(o => o.id)}>
                                        {filteredOrders.map((order) => (
                                            <OrderBoardSortableItem
                                                key={order.id}
                                                id={order.id}
                                                data={{ status }}
                                            >
                                                <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 mb-3 cursor-pointer" onClick={() => onOrderClick(order)}>
                                                    <button
                                                        data-no-drag="true"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDownloadTicket(order);
                                                        }}
                                                        className="absolute top-2 right-2 p-1 text-gray-500 hover:text-gray-700"
                                                        title="Descargar ticket"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                                        </svg>
                                                    </button>
                                                    <div className="flex justify-between items-start mb-2">
                                                        <span className="font-bold text-gray-800">#{order.order_number}</span>
                                                    </div>
                                                    <div className="text-sm text-gray-700 mb-1">
                                                        <span className="font-semibold">Fecha creación:</span> {formatDate(order.created_at)}
                                                    </div>
                                                    <div className="mb-2">
                                                        <div className="text-sm text-gray-700 mb-1">
                                                            <span className="font-semibold">Cliente:</span> {order.customer?.name || 'Sin nombre'}
                                                        </div>
                                                        <div className="text-sm text-gray-700 mb-1">
                                                            <span className="font-semibold">Tipo de orden:</span> {order.order_type === 'pickup' ? 'Recoger en local' : 'Entrega a domicilio'}
                                                        </div>
                                                        {order.order_type === 'delivery' && order.address && (
                                                            <div className="text-sm text-gray-700 mb-1">
                                                                <span className="font-semibold">Dirección:</span> {order.address.exactAddress}, {order.address.city}
                                                            </div>
                                                        )}
                                                        {order.order_type === 'pickup' && order.address && (
                                                            <div className="text-sm text-gray-700 mb-1">
                                                                <span className="font-semibold">Dirección:</span> {order.address.address}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="text-sm text-gray-700 mb-2">
                                                        <span className="font-semibold">Productos:</span> {getProductDescription(order)}
                                                    </div>

                                                    <div className="flex justify-between items-center border-t pt-2">
                                                        <span className="font-bold text-lg">${order.total?.toFixed(2)}</span>
                                                        <Button size="sm" variant="plain" icon={<HiOutlineEye />} onClick={(e) => { e.stopPropagation(); onOrderClick(order); }}>
                                                            Ver Detalle
                                                        </Button>
                                                    </div>

                                                    {order.status === ORDER_STATUS.PENDING && (
                                                        <div className="mt-3">
                                                            <button
                                                                onClick={(e) => handleRejectOrder(e, order.id)}
                                                                className="text-sm text-red-600 underline hover:text-red-800"
                                                                onMouseDown={(e) => e.stopPropagation()}
                                                                onPointerDown={(e) => e.stopPropagation()}
                                                            >
                                                                Rechazar orden
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </OrderBoardSortableItem>
                                        ))}
                                    </SortableContext>
                                </OrderBoardColumn>
                            );
                        })}
                </div>
                <DragOverlay zIndex={9999} dropAnimation={dropAnimationConfig} modifiers={[]}>
                    {activeId ? (
                        <div className="bg-white shadow-xl rounded-lg border-2 border-blue-400 transform scale-105" style={{ width: '320px' }}>
                            {(() => {
                                const order = orders.find(o => o.id === activeId);
                                if (!order) return null;

                                return (
                                    <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 mb-3">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-bold text-gray-800">#{order.order_number}</span>
                                            <span className="text-sm text-gray-500">{formatDate(order.created_at)}</span>
                                        </div>
                                        <div className="mb-2">
                                            <div className="text-sm text-gray-700 mb-1">
                                                <span className="font-semibold">Cliente:</span> {order.customer?.name || 'Sin nombre'}
                                            </div>
                                            <div className="text-sm text-gray-700 mb-1">
                                                <span className="font-semibold">Tipo de orden:</span> {order.order_type === 'pickup' ? 'Recoger en local' : 'Entrega a domicilio'}
                                            </div>
                                            {order.order_type === 'delivery' && order.address && (
                                                <div className="text-sm text-gray-700 mb-1">
                                                    <span className="font-semibold">Dirección:</span> {order.address.exactAddress}, {order.address.city}
                                                </div>
                                            )}
                                            {order.order_type === 'pickup' && order.address && (
                                                <div className="text-sm text-gray-700 mb-1">
                                                    <span className="font-semibold">Dirección:</span> {order.address.address}
                                                </div>
                                            )}
                                        </div>
                                        <div className="text-sm text-gray-700 mb-2">
                                            <span className="font-semibold">Productos:</span> {getProductDescription(order)}
                                        </div>
                                    </div>
                                );
                            })()}
                        </div>
                    ) : null}
                </DragOverlay>
            </DndContext>
            {rejectModal.isOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <h3 className="text-lg font-bold mb-4">Rechazar Orden</h3>
                        <textarea
                            className="w-full border rounded-sm p-3 mb-4 min-h-[120px]"
                            placeholder="Motivo del rechazo..."
                            value={rejectModal.reason}
                            onChange={(e) => setRejectModal({ ...rejectModal, reason: e.target.value })}
                        />
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setRejectModal({ isOpen: false, orderId: '', reason: '' })}
                                className="px-4 py-2 border border-gray-300 rounded-sm"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={confirmReject}
                                className="px-4 py-2 bg-red-600 text-white rounded-sm"
                                disabled={!rejectModal.reason.trim()}
                            >
                                Confirmar Rechazo
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrderBoard;