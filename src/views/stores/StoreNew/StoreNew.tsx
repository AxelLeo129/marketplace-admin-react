import StoreForm, {
    FormModel,
    SetSubmitting,
} from '@/views/stores/StoresForm/StoreForm'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import { useNavigate } from 'react-router-dom'
import { apiCreateStore } from '@/services/StoresService'
import get from 'lodash/get'

const StoreNew = () => {
    const navigate = useNavigate()

    const addStore = async (data: FormModel) => {
        const response = await apiCreateStore<boolean, FormModel>(data)
        return response.data
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            setSubmitting(true)
            const success = await addStore(values)
            setSubmitting(false)
            if (success) {
                toast.push(
                    <Notification
                        title={'Agregada exitosamente'}
                        type="success"
                        duration={2500}
                    >Tienda creada exitosamente</Notification>,
                    {
                        placement: 'top-center',
                    }
                )
                navigate('/stores')
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al crear tienda'}
                    type="danger"
                    duration={2500}
                >{get(error, 'response.data.error')}</Notification>,
                {
                    placement: 'top-center',
                }
            )
        }

    }

    const handleDiscard = () => {
        navigate('/stores')
    }

    return (
        <>
            <StoreForm
                type="new"
                onFormSubmit={handleFormSubmit}
                onDiscard={handleDiscard}
            />
        </>
    )
}

export default StoreNew
