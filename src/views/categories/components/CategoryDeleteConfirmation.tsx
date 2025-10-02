import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import {
    toggleDeleteConfirmation,
    deleteCategory,
    getCategories,
    useAppDispatch,
    useAppSelector,
} from '../store'

const CategoryDeleteConfirmation = ({ onSuccess }: { onSuccess?: () => void }) => {
    const dispatch = useAppDispatch()
    const dialogOpen = useAppSelector(
        (state) => state.categoryList.data.deleteConfirmation
    )
    const selectedCategory = useAppSelector(
        (state) => state.categoryList.data.selectedCategory
    )
    const tableData = useAppSelector(
        (state) => state.categoryList.data.tableData
    )

    const onDialogClose = () => {
        dispatch(toggleDeleteConfirmation(false))
    }

    const onDelete = async () => {
        dispatch(toggleDeleteConfirmation(false))
        const success = await deleteCategory({ id: selectedCategory })

        if (success) {
            dispatch(getCategories(tableData))
            toast.push(
                <Notification
                    title={'Eliminado Exitosamente'}
                    type="success"
                    duration={4000}
                >Categoría Eliminada Correctamente</Notification>,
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
            title="Eliminar Categoría"
            confirmButtonColor="red-600"
            onClose={onDialogClose}
            onRequestClose={onDialogClose}
            onCancel={onDialogClose}
            onConfirm={onDelete}
        >
            <p>¿Estás seguro de que deseas eliminar esta categoría?</p>
        </ConfirmDialog>
    )
}

export default CategoryDeleteConfirmation
