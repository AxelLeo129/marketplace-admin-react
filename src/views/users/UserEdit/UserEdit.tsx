import { useEffect } from 'react'
import Loading from '@/components/shared/Loading'
import DoubleSidedImage from '@/components/shared/DoubleSidedImage'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import reducer, {
    getUser,
    updateUser,
    deleteUser,
    useAppSelector,
    useAppDispatch,
} from './store'
import { injectReducer } from '@/store'
import { useLocation, useNavigate } from 'react-router-dom'

import UserForm, {
    FormModel,
    SetSubmitting,
    OnDeleteCallback,
    baseValidationSchema,
} from '@/views/users/UserForm'
import isEmpty from 'lodash/isEmpty'
import { get, pick, toLower } from 'lodash'
import * as Yup from 'yup'

injectReducer('userEdit', reducer)


const UserEdit = () => {
    const dispatch = useAppDispatch()

    const location = useLocation()
    const navigate = useNavigate()

    const userData = useAppSelector(
        (state) => state.userEdit.data.userData
    )
    const loading = useAppSelector(
        (state) => state.userEdit.data.loading
    )

    const fetchData = (data: { _id: string }) => {
        dispatch(getUser(data))
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            setSubmitting(true)
            const success = await updateUser(get(values, '_id') || '', pick(values, 'first_name', 'last_name', 'enabled', 'phone', 'role', 'stores', 'apps'))
            setSubmitting(false)
            if (success) {
                popNotification('Actualizado')
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al actualizar usuario'}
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
        navigate('/users')
    }

    const handleDelete = async (setDialogOpen: OnDeleteCallback) => {
        setDialogOpen(false)
        const success = await deleteUser({ id: userData._id })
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
        navigate('/users')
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
                {!isEmpty(userData) && (
                    <>
                        <UserForm
                            type="edit"
                            initialData={userData}
                            validationSchema={baseValidationSchema}
                            onFormSubmit={handleFormSubmit}
                            onDiscard={handleDiscard}
                            onDelete={handleDelete}
                        />
                    </>
                )}
            </Loading>
            {!loading && isEmpty(userData) && (
                <div className="h-full flex flex-col items-center justify-center">
                    <DoubleSidedImage
                        src="/img/others/img-2.png"
                        darkModeSrc="/img/others/img-2-dark.png"
                        alt="No se encontró ningún usuario!"
                    />
                    <h3 className="mt-8">No se encontró ningún usuario!</h3>
                </div>
            )}
        </>
    )
}

export default UserEdit
