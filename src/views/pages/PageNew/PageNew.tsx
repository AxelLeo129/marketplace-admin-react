import PageForm, {
    FormModel,
    SetSubmitting,
} from '@/views/pages/PagesForm/PageForm'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import { useNavigate } from 'react-router-dom'
import { apiCreatePage } from '@/services/PagesService'

const PageNew = () => {
    const navigate = useNavigate()

    const addPage = async (data: FormModel) => {
        const response = await apiCreatePage<boolean, FormModel>(data)
        return response.data
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        setSubmitting(true)
        const success = await addPage(values)
        setSubmitting(false)
        if (success) {
            toast.push(
                <Notification
                    title={'Successfuly added'}
                    type="success"
                    duration={2500}
                >Pagina creada exitosamente</Notification>,
                {
                    placement: 'top-center',
                }
            )
            navigate('/pages')
        }
    }

    const handleDiscard = () => {
        navigate('/pages')
    }

    return (
        <>
            <PageForm
                type="new"
                onFormSubmit={handleFormSubmit}
                onDiscard={handleDiscard}
            />
        </>
    )
}

export default PageNew
