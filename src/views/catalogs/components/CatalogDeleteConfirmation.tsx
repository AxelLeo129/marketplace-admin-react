import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import {
    toggleDeleteConfirmation,
    deleteCatalogs,
    getCatalogs,
    useAppDispatch,
    useAppSelector,
} from '../store'

const CatalogDeleteConfirmation = ({ onSuccess }: { onSuccess?: () => void }) => {
    const dispatch = useAppDispatch()
    const dialogOpen = useAppSelector(
        (state) => state.catalogList.data.deleteConfirmation
    )
    const selectedCatalog = useAppSelector(
        (state) => state.catalogList.data.selectedCatalog
    )
    const tableData = useAppSelector(
        (state) => state.catalogList.data.tableData
    )

    const onDialogClose = () => {
        dispatch(toggleDeleteConfirmation(false))
    }

    const onDelete = async () => {
        const storeId = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        dispatch(toggleDeleteConfirmation(false))
        const success = await deleteCatalogs(storeId, { id: selectedCatalog })

        if (success) {
            onSuccess?.()
            toast.push(
                <Notification
                    title={'Eliminado Exitosamente'}
                    type="success"
                    duration={4000}
                >Catálogo Eliminado Correctamente</Notification>,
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
            title="Eliminar Catálogo"
            confirmButtonColor="red-600"
            onClose={onDialogClose}
            onRequestClose={onDialogClose}
            onCancel={onDialogClose}
            onConfirm={onDelete}
        >
            <p>¿Estás seguro de que deseas eliminar este catálogo?</p>
        </ConfirmDialog>
    )
}

export default CatalogDeleteConfirmation
