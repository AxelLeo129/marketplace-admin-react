import CatalogForm, {
    FormModel,
    SetSubmitting,
} from '@/views/catalogs/CatalogsForm/CatalogForm'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import { useNavigate } from 'react-router-dom'
import { apiAssingCatalog } from '@/services/CatalogsService'

const CatalogNew = ({
    onSuccess,
    onDiscard,
}: {
    onSuccess: () => void
    onDiscard: () => void
}) => {
    const assignCatalog = async (storeId: string, data: FormModel) => {
        const response = await apiAssingCatalog<boolean, FormModel>(storeId, data)
        return response.data
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        const storeId = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        setSubmitting(true)
        const success = await assignCatalog(storeId, values)
        setSubmitting(false)
        if (success) {
            toast.push(
                <Notification
                    title={'Agregada exitosamente'}
                    type="success"
                    duration={2500}
                >Catálogo creado exitosamente</Notification>,
                {
                    placement: 'top-center',
                }
            )
            onSuccess()
        }
    }

    return (
        <>
            <CatalogForm
                type="new"
                onFormSubmit={handleFormSubmit}
                onDiscard={onDiscard}
            />
        </>
    )
}

export default CatalogNew
