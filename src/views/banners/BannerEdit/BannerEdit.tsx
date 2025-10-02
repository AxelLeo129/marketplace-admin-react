import { useEffect } from 'react'
import Loading from '@/components/shared/Loading'
import DoubleSidedImage from '@/components/shared/DoubleSidedImage'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import reducer, {
    getBanner,
    updateBanner,
    deleteBanner,
    useAppSelector,
    useAppDispatch,
} from './store'
import { injectReducer } from '@/store'
import { useLocation, useNavigate } from 'react-router-dom'

import BannerForm, {
    FormModel,
    SetSubmitting,
    OnDeleteCallback,
} from '@/views/banners/BannerForm'
import isEmpty from 'lodash/isEmpty'
import { get, omit, pick, toLower } from 'lodash'

injectReducer('bannerEdit', reducer)

const BannerEdit = () => {
    const dispatch = useAppDispatch()

    const location = useLocation()
    const navigate = useNavigate()

    const bannerData = useAppSelector(
        (state) => state.bannerEdit.data.bannerData
    )
    const loading = useAppSelector(
        (state) => state.bannerEdit.data.loading
    )

    const fetchData = (data: { _id: string }) => {
        dispatch(getBanner(data))
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            setSubmitting(true)
            const success = await updateBanner(get(values, '_id') || '', pick(values, 'name', 'description', 'enabled', 'thumbnail_url', 'store_id'))
            setSubmitting(false)
            if (success) {
                popNotification('Actualizado')
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al actualizar banner'}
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
        navigate('/banners')
    }

    const handleDelete = async (id: string, setDialogOpen: OnDeleteCallback) => {
        setDialogOpen(false)
        const success = await deleteBanner({ id })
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
                Usuario {toLower(keyword)} con éxito
            </Notification>,
            {
                placement: 'top-center',
            }
        )
        navigate('/banners')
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
                {!isEmpty(bannerData) && (
                    <>
                        <BannerForm
                            type="edit"
                            initialData={bannerData}
                            onFormSubmit={handleFormSubmit}
                            onDiscard={handleDiscard}
                            onDelete={handleDelete}
                        />
                    </>
                )}
            </Loading>
            {!loading && isEmpty(bannerData) && (
                <div className="h-full flex flex-col items-center justify-center">
                    <DoubleSidedImage
                        src="/img/others/img-2.png"
                        darkModeSrc="/img/others/img-2-dark.png"
                        alt="No se encontró ningúna página!"
                    />
                    <h3 className="mt-8">No se encontró ningún banner!</h3>
                </div>
            )}
        </>
    )
}

export default BannerEdit
