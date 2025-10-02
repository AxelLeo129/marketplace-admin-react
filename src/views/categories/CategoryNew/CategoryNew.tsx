import CategoryForm, {
    FormModel,
    SetSubmitting,
} from '@/views/categories/CategoriesForm/CategoryForm'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import { useNavigate } from 'react-router-dom'
import { apiCreateCategory } from '@/services/CategoriesService'
import get from 'lodash/get'

const CategoryNew = () => {
    const navigate = useNavigate();
    const addCategory = async (data: FormModel) => {
        const response = await apiCreateCategory<boolean, FormModel>(data)
        return response.data
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            setSubmitting(true)
            const success = await addCategory({ ...values, order: 9999999 })
            setSubmitting(false)
            if (success) {
                toast.push(
                    <Notification
                        title={'Agregada exitosamente'}
                        type="success"
                        duration={2500}
                    >Categoría creada exitosamente</Notification>,
                    {
                        placement: 'top-center',
                    }
                )
                navigate('/categories')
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
        navigate('/categories')
    }

    return (
        <>
            <CategoryForm
                type="new"
                onFormSubmit={handleFormSubmit}
                onDiscard={handleDiscard}
            />
        </>
    )
}

export default CategoryNew
