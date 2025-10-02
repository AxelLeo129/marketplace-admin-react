import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import {
    toggleDeleteConfirmation,
    deleteStore,
    getStores,
    useAppDispatch,
    useAppSelector,
} from '../store'

const StoreDeleteConfirmation = () => {
    const dispatch = useAppDispatch()
    const dialogOpen = useAppSelector(
        (state) => state.storeList.data.deleteConfirmation
    )
    const selectedStore = useAppSelector(
        (state) => state.storeList.data.selectedStore
    )
    const tableData = useAppSelector(
        (state) => state.storeList.data.tableData
    )

    const onDialogClose = () => {
        dispatch(toggleDeleteConfirmation(false))
    }

    const onDelete = async () => {
        dispatch(toggleDeleteConfirmation(false))
        const success = await deleteStore({ id: selectedStore })

        if (success) {
            dispatch(getStores(tableData))
            toast.push(
                <Notification
                    title={'Eliminada Exitosamente'}
                    type="success"
                    duration={4000}
                >Tienda Eliminada Correctamente</Notification>,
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
            title="Eliminar Tienda"
            confirmButtonColor="red-600"
            onClose={onDialogClose}
            onRequestClose={onDialogClose}
            onCancel={onDialogClose}
            onConfirm={onDelete}
        >
            <p>¿Estás seguro de que deseas eliminar esta tienda?</p>
        </ConfirmDialog>
    )
}

export default StoreDeleteConfirmation
