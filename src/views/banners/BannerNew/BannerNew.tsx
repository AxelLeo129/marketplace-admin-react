import BannerForm, {
    FormModel,
    SetSubmitting,
} from '@/views/banners/BannerForm/BannerForm'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import { useNavigate } from 'react-router-dom'
import { apiCreateBanner } from '@/services/BannersService'
import get from 'lodash/get'

const BannerNew = () => {
    const navigate = useNavigate()

    const addBanner = async (data: FormModel) => {
        const response = await apiCreateBanner<boolean, FormModel>(data)
        return response.data
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            setSubmitting(true)
            const success = await addBanner(values)
            setSubmitting(false)
            if (success) {
                toast.push(
                    <Notification
                        title={'Successfuly added'}
                        type="success"
                        duration={2500}
                    >Banner creado exitosamente</Notification>,
                    {
                        placement: 'top-center',
                    }
                )
                navigate('/banners')
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al crear banner'}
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
        navigate('/banners')
    }

    return (
        <>
            <BannerForm
                type="new"
                onFormSubmit={handleFormSubmit}
                onDiscard={handleDiscard}
            />
        </>
    )
}

export default BannerNew
