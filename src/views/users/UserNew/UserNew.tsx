import UserForm, {
    FormModel,
    SetSubmitting,
} from '@/views/users/UserForm/UserForm'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import { useNavigate } from 'react-router-dom'
import { apiCreateUser } from '@/services/UsersService'
import get from 'lodash/get'

const UserNew = () => {
    const navigate = useNavigate()

    const addUser = async (data: FormModel) => {
        const response = await apiCreateUser<boolean, FormModel>(data)
        return response.data
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        try {
            setSubmitting(true)
            const success = await addUser(values)
            setSubmitting(false)
            if (success) {
                toast.push(
                    <Notification
                        title={'Successfuly added'}
                        type="success"
                        duration={2500}
                    >Usuario creado exitosamente</Notification>,
                    {
                        placement: 'top-center',
                    }
                )
                navigate('/users')
            }
        } catch (error) {
            setSubmitting(false)
            toast.push(
                <Notification
                    title={'Error al crear usuario'}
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

    return (
        <>
            <UserForm
                type="new"
                onFormSubmit={handleFormSubmit}
                onDiscard={handleDiscard}
            />
        </>
    )
}

export default UserNew
