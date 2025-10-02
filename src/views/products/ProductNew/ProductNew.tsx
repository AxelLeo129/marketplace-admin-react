import ProductForm, {
    FormModel,
    SetSubmitting,
} from '@/views/products/ProductsForm/ProductForm'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import { useNavigate } from 'react-router-dom'
import { apiAssignCategoryToProduct, apiCreateProduct } from '@/services/ProductsService'
import get from 'lodash/get'
import omit from 'lodash/omit'

const ProductNew = () => {
    const navigate = useNavigate()

    const addProduct = async (data: FormModel) => {
        const response = await apiCreateProduct<any, FormModel>(data)
        return response.data
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            setSubmitting(true)
            const formData: any = get(values, 'formData', {})
            console.log('formData', formData)
            const response = await addProduct(omit(formData, ['category_id']) as any)
            setSubmitting(false)
            if (response) {
                if (get(values, 'formData.category_id')) {
                    await apiAssignCategoryToProduct((get(formData, 'category_id') || ''), {
                        products: [
                            get(response, 'result.entity_id')
                        ]
                    })
                }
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
                navigate('/products')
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
        navigate('/products')
    }

    return (
        <>
            <ProductForm
                type="new"
                onFormSubmit={handleFormSubmit}
                onDiscard={handleDiscard}
            />
        </>
    )
}

export default ProductNew
