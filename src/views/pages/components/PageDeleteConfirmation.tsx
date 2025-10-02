import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import {
    toggleDeleteConfirmation,
    deletePage,
    getPages,
    useAppDispatch,
    useAppSelector,
} from '../store'

const PageDeleteConfirmation = () => {
    const dispatch = useAppDispatch()
    const dialogOpen = useAppSelector(
        (state) => state.pageList.data.deleteConfirmation
    )
    const selectedPage = useAppSelector(
        (state) => state.pageList.data.selectedPage
    )
    const tableData = useAppSelector(
        (state) => state.pageList.data.tableData
    )

    const onDialogClose = () => {
        dispatch(toggleDeleteConfirmation(false))
    }

    const onDelete = async () => {
        dispatch(toggleDeleteConfirmation(false))
        const success = await deletePage({ id: selectedPage })

        if (success) {
            dispatch(getPages(tableData))
            toast.push(
                <Notification
                    title={'Eliminado Exitosamente'}
                    type="success"
                    duration={4000}
                >Pagina Eliminada Correctamente</Notification>,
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
            title="Eliminar Pagina"
            confirmButtonColor="red-600"
            onClose={onDialogClose}
            onRequestClose={onDialogClose}
            onCancel={onDialogClose}
            onConfirm={onDelete}
        >
            <p>¿Estás seguro de que deseas eliminar esta pagina?</p>
        </ConfirmDialog>
    )
}

export default PageDeleteConfirmation
