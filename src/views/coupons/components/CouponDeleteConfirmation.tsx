import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import {
    toggleDeleteConfirmation,
    deleteCoupon,
    getCoupons,
    useAppDispatch,
    useAppSelector,
} from '../store'

const CouponDeleteConfirmation = () => {
    const dispatch = useAppDispatch()
    const dialogOpen = useAppSelector(
        (state) => state.couponList.data.deleteConfirmation
    )
    const selectedCoupon = useAppSelector(
        (state) => state.couponList.data.selectedCoupon
    )
    const tableData = useAppSelector(
        (state) => state.couponList.data.tableData
    )

    const onDialogClose = () => {
        dispatch(toggleDeleteConfirmation(false))
    }

    const onDelete = async () => {
        dispatch(toggleDeleteConfirmation(false))
        const success = await deleteCoupon({ id: selectedCoupon })

        if (success) {
            dispatch(getCoupons(tableData))
            toast.push(
                <Notification
                    title={'Eliminado Exitosamente'}
                    type="success"
                    duration={4000}
                >Cupón Eliminado Correctamente</Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }

    return (
        <ConfirmDialog
            isOpen={dialogOpen}
            type="danger"
            title="Eliminar Cupón"
            confirmButtonColor="red-600"
            onClose={onDialogClose}
            onRequestClose={onDialogClose}
            onCancel={onDialogClose}
            onConfirm={onDelete}
        >
            <p>¿Estás seguro de que deseas eliminar este cupón?</p>
        </ConfirmDialog>
    )
}

export default CouponDeleteConfirmation
