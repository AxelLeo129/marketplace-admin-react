import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import {
    toggleDeleteConfirmation,
    deleteBanner,
    getBanners,
    useAppDispatch,
    useAppSelector,
} from '../store'

const BannerDeleteConfirmation = () => {
    const dispatch = useAppDispatch()
    const dialogOpen = useAppSelector(
        (state) => state.bannerList.data.deleteConfirmation
    )
    const selectedBanner = useAppSelector(
        (state) => state.bannerList.data.selectedBanner
    )
    const tableData = useAppSelector(
        (state) => state.bannerList.data.tableData
    )

    const onDialogClose = () => {
        dispatch(toggleDeleteConfirmation(false))
    }

    const onDelete = async () => {
        dispatch(toggleDeleteConfirmation(false))
        const success = await deleteBanner({ id: selectedBanner })

        if (success) {
            dispatch(getBanners(tableData))
            toast.push(
                <Notification
                    title={'Eliminado Exitosamente'}
                    type="success"
                    duration={4000}
                >Banner Eliminada Correctamente</Notification>,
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
            title="Eliminar Banner"
            confirmButtonColor="red-600"
            onClose={onDialogClose}
            onRequestClose={onDialogClose}
            onCancel={onDialogClose}
            onConfirm={onDelete}
        >
            <p>¿Estás seguro de que deseas eliminar este banner?</p>
        </ConfirmDialog>
    )
}

export default BannerDeleteConfirmation
