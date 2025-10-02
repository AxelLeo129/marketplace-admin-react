import { useEffect } from 'react'
import Loading from '@/components/shared/Loading'
import DoubleSidedImage from '@/components/shared/DoubleSidedImage'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import reducer, {
    getRol,
    updateRol,
    deleteRol,
    useAppSelector,
    useAppDispatch,
} from './store'
import { injectReducer } from '@/store'
import { useLocation, useNavigate } from 'react-router-dom'

import RolForm, {
    FormModel,
    SetSubmitting,
    OnDeleteCallback,
} from '@/views/roles/RolesForm'
import isEmpty from 'lodash/isEmpty'
import { get, omit, pick, toLower } from 'lodash'

injectReducer('rolEdit', reducer)

const RolEdit = () => {
    const dispatch = useAppDispatch()

    const location = useLocation()
    const navigate = useNavigate()

    const rolData = useAppSelector(
        (state) => state.rolEdit.data.rolData
    )
    const loading = useAppSelector(
        (state) => state.rolEdit.data.loading
    )

    const fetchData = (data: { _id: string }) => {
        dispatch(getRol(data))
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            setSubmitting(true)
            const success = await updateRol(get(values, '_id') || '', pick(values, 'name', 'description', 'pages'))
            setSubmitting(false)
            if (success) {
                popNotification('Actualizado')
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al actualizar rol'}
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
        navigate('/roles')
    }

    const handleDelete = async (setDialogOpen: OnDeleteCallback) => {
        setDialogOpen(false)
        const success = await deleteRol({ id: rolData._id })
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
        navigate('/roles')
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
                {!isEmpty(rolData) && (
                    <>
                        <RolForm
                            type="edit"
                            initialData={rolData}
                            onFormSubmit={handleFormSubmit}
                            onDiscard={handleDiscard}
                            onDelete={handleDelete}
                        />
                    </>
                )}
            </Loading>
            {!loading && isEmpty(rolData) && (
                <div className="h-full flex flex-col items-center justify-center">
                    <DoubleSidedImage
                        src="/img/others/img-2.png"
                        darkModeSrc="/img/others/img-2-dark.png"
                        alt="No se encontró ningún rol!"
                    />
                    <h3 className="mt-8">No se encontró ningún rol!</h3>
                </div>
            )}
        </>
    )
}

export default RolEdit
