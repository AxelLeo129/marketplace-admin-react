import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import {
    toggleDeleteConfirmation,
    deleteUser,
    getUsers,
    useAppDispatch,
    useAppSelector,
} from '../store'

const UserDeleteConfirmation = () => {
    const dispatch = useAppDispatch()
    const dialogOpen = useAppSelector(
        (state) => state.userList.data.deleteConfirmation
    )
    const selectedUser = useAppSelector(
        (state) => state.userList.data.selectedUser
    )
    const tableData = useAppSelector(
        (state) => state.userList.data.tableData
    )

    const onDialogClose = () => {
        dispatch(toggleDeleteConfirmation(false))
    }

    const onDelete = async () => {
        dispatch(toggleDeleteConfirmation(false))
        const success = await deleteUser({ id: selectedUser })

        if (success) {
            dispatch(getUsers(tableData))
            toast.push(
                <Notification
                    title={'Eliminado Exitosamente'}
                    type="success"
                    duration={4000}
                >Usuario Eliminado Correctamente</Notification>,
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
            title="Eliminar Usuario"
            confirmButtonColor="red-600"
            onClose={onDialogClose}
            onRequestClose={onDialogClose}
            onCancel={onDialogClose}
            onConfirm={onDelete}
        >
            <p>¿Estás seguro de que deseas eliminar este usuario?</p>
        </ConfirmDialog>
    )
}

export default UserDeleteConfirmation
