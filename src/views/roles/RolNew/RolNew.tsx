import RolForm, {
    FormModel,
    SetSubmitting,
} from '@/views/roles/RolesForm/RolForm'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import { useNavigate } from 'react-router-dom'
import { apiCreateRol } from '@/services/RolesService'

const RolNew = () => {
    const navigate = useNavigate()

    const addRol = async (data: FormModel) => {
        const response = await apiCreateRol<boolean, FormModel>(data)
        return response.data
    }

    const handleFormSubmit = async (
        values: FormModel,
        setSubmitting: SetSubmitting
    ) => {
        setSubmitting(true)
        const success = await addRol(values)
        setSubmitting(false)
        if (success) {
            toast.push(
                <Notification
                    title={'Successfuly added'}
                    type="success"
                    duration={2500}
                >Rol creado exitosamente</Notification>,
                {
                    placement: 'top-center',
                }
            )
            navigate('/roles')
        }
    }

    const handleDiscard = () => {
        navigate('/roles')
    }

    return (
        <>
            <RolForm
                type="new"
                onFormSubmit={handleFormSubmit}
                onDiscard={handleDiscard}
            />
        </>
    )
}

export default RolNew
