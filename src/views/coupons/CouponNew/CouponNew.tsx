import CouponForm, {
    FormModel,
    SetSubmitting,
} from '@/views/coupons/CouponForm/CouponForm'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import { useNavigate } from 'react-router-dom'
import { apiCreateCoupon } from '@/services/CouponsService'
import get from 'lodash/get'

const CouponNew = () => {
    const navigate = useNavigate()

    const addCoupon = async (data: FormModel) => {
        const payload = {
            ...data,
            start_date: new Date((get(data, 'start_date') || '')).toISOString(),
            end_date: new Date((get(data, 'end_date') || '')).toISOString()
        }
        const response = await apiCreateCoupon<boolean, FormModel>(payload)
        return response.data
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            setSubmitting(true)
            const success = await addCoupon(values)
            setSubmitting(false)
            if (success) {
                toast.push(
                    <Notification
                        title={'Successfuly added'}
                        type="success"
                        duration={2500}
                    >Cupón creado exitosamente</Notification>,
                    {
                        placement: 'top-center',
                    }
                )
                navigate('/coupons')
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al crear cupón'}
                    type="danger"
                    duration={2500}
                >{get(error, 'message')}</Notification>,
                {
                    placement: 'top-center',
                }
            )
        }

    }

    const handleDiscard = () => {
        navigate('/coupons')
    }

    return (
        <>
            <CouponForm
                type="new"
                onFormSubmit={handleFormSubmit}
                onDiscard={handleDiscard}
            />
        </>
    )
}

export default CouponNew
