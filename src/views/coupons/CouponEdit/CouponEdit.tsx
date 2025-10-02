import { useEffect } from 'react'
import Loading from '@/components/shared/Loading'
import DoubleSidedImage from '@/components/shared/DoubleSidedImage'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import reducer, {
    getCoupon,
    updateCoupon,
    deleteCoupon,
    useAppSelector,
    useAppDispatch,
} from './store'
import { injectReducer } from '@/store'
import { useLocation, useNavigate } from 'react-router-dom'

import CouponForm, {
    FormModel,
    SetSubmitting,
    OnDeleteCallback,
    validationSchema,
} from '@/views/coupons/CouponForm'
import isEmpty from 'lodash/isEmpty'
import { get, isNil, pick, toLower } from 'lodash'
import * as Yup from 'yup'

injectReducer('couponEdit', reducer)

const CouponEdit = () => {
    const dispatch = useAppDispatch()

    const location = useLocation()
    const navigate = useNavigate()

    const couponData = useAppSelector(
        (state) => state.couponEdit.data.couponData
    )
    const loading = useAppSelector(
        (state) => state.couponEdit.data.loading
    )

    const fetchData = (data: { _id: string }) => {
        dispatch(getCoupon(data))
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            setSubmitting(true)
            const payload = {
                ...values,
                ...(!isNil(get(values, 'start_date')) ? { start_date: new Date((get(values, 'start_date') || '')).toISOString() } : {}),
                ...(!isNil(get(values, 'end_date')) ? { end_date: new Date((get(values, 'end_date') || '')).toISOString() } : {}),
            }
            const success = await updateCoupon(get(payload, '_id') || '', pick(payload, 'type', 'value', 'enabled', 'max_discount', 'start_date', 'end_date', 'max_uses', 'min_order_value', 'multiple_uses_per_user', 'code', 'scope'))
            setSubmitting(false)
            if (success) {
                popNotification('Actualizado')
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al actualizar cupón'}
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

    const handleDelete = async (id: string, setDialogOpen: OnDeleteCallback) => {
        setDialogOpen(false)
        const success = await deleteCoupon({ id })
        if (success) {
            popNotification('Eliminado')
        }
    }

    const popNotification = (keyword: string) => {
        toast.push(
            <Notification
                title={`${keyword} con éxito`}
                type="success"
                duration={2500}
            >
                Cupón {toLower(keyword)} con éxito
            </Notification>,
            {
                placement: 'top-center',
            }
        )
        navigate('/coupons')
    }

    useEffect(() => {
        const path = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        const rquestParam = { _id: path }
        fetchData(rquestParam)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname])

    return (
        <>
            <Loading loading={loading}>
                {!isEmpty(couponData) && (
                    <>
                        <CouponForm
                            type="edit"
                            initialData={couponData}
                            validationSchema={validationSchema}
                            onFormSubmit={handleFormSubmit}
                            onDiscard={handleDiscard}
                            onDelete={handleDelete}
                        />
                    </>
                )}
            </Loading>
            {!loading && isEmpty(couponData) && (
                <div className="h-full flex flex-col items-center justify-center">
                    <DoubleSidedImage
                        src="/img/others/img-2.png"
                        darkModeSrc="/img/others/img-2-dark.png"
                        alt="No se encontró ningún cupón!"
                    />
                    <h3 className="mt-8">No se encontró ningún cupón!</h3>
                </div>
            )}
        </>
    )
}

export default CouponEdit
