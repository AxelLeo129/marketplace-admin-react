import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import {
    toggleDeleteConfirmation,
    deleteRol,
    getRoles,
    useAppDispatch,
    useAppSelector,
} from '../store'

const RolDeleteConfirmation = () => {
    const dispatch = useAppDispatch()
    const dialogOpen = useAppSelector(
        (state) => state.rolList.data.deleteConfirmation
    )
    const selectedRol = useAppSelector(
        (state) => state.rolList.data.selectedRol
    )
    const tableData = useAppSelector(
        (state) => state.rolList.data.tableData
    )

    const onDialogClose = () => {
        dispatch(toggleDeleteConfirmation(false))
    }

    const onDelete = async () => {
        dispatch(toggleDeleteConfirmation(false))
        const success = await deleteRol({ id: selectedRol })

        if (success) {
            dispatch(getRoles(tableData))
            toast.push(
                <Notification
                    title={'Eliminado Exitosamente'}
                    type="success"
                    duration={4000}
                >Rol Eliminado Correctamente</Notification>,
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
            title="Eliminar Rol"
            confirmButtonColor="red-600"
            onClose={onDialogClose}
            onRequestClose={onDialogClose}
            onCancel={onDialogClose}
            onConfirm={onDelete}
        >
            <p>¿Estás seguro de que deseas eliminar este rol?</p>
        </ConfirmDialog>
    )
}

export default RolDeleteConfirmation
