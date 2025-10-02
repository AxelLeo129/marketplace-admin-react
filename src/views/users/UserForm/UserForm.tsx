import { forwardRef, useState } from 'react'
import { FormContainer } from '@/components/ui/Form'
import Button from '@/components/ui/Button'
import StickyFooter from '@/components/shared/StickyFooter'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import { Form, Formik, FormikProps } from 'formik'
import BasicInformationFields from './BasicInformationFields'
import cloneDeep from 'lodash/cloneDeep'
import { HiOutlineTrash } from 'react-icons/hi'
import { AiOutlineSave } from 'react-icons/ai'
import * as Yup from 'yup'

// eslint-disable-next-line  @typescript-eslint/no-explicit-any
type FormikRef = FormikProps<any>

type InitialData = {
    first_name?: string
    last_name?: string
    email?: string
    password?: string
    repeat_password?: string
    enabled?: boolean
    role?: string
}

export type FormModel = InitialData

export type SetSubmitting = (isSubmitting: boolean) => void

export type OnDeleteCallback = React.Dispatch<React.SetStateAction<boolean>>

type OnDelete = (callback: OnDeleteCallback) => void

type UserForm = {
    initialData?: InitialData
    type: 'edit' | 'new'
    validationSchema?: any,
    onDiscard?: () => void
    onDelete?: OnDelete
    onFormSubmit: (formData: FormModel, setSubmitting: SetSubmitting) => void
}

export const baseValidationSchema = Yup.object().shape({
    first_name: Yup.string().required('Nombre requerido'),
    last_name: Yup.string().required('Apellido requerido'),
    email: Yup.string().matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Correo no válido'
    ).required('Correo requerido'),
    phone: Yup.string()
        .matches(
            /^(\+507|507)?(2|3|4|5|6)\d{7}$/,
            'Número de teléfono inválido, debe tener 8 dígitos y comenzar con 2, 3, 4, 5 o 6'
        )
        .required('Teléfono requerido'),
    role: Yup.string().required("El rol es obligatorio")
})

const DeleteUserButton = ({ onDelete }: { onDelete: OnDelete }) => {
    const [dialogOpen, setDialogOpen] = useState(false)

    const onConfirmDialogOpen = () => {
        setDialogOpen(true)
    }

    const onConfirmDialogClose = () => {
        setDialogOpen(false)
    }

    const handleConfirm = () => {
        onDelete?.(setDialogOpen)
    }

    return (
        <>
            <Button
                className="text-red-600"
                variant="plain"
                size="sm"
                icon={<HiOutlineTrash />}
                type="button"
                onClick={onConfirmDialogOpen}
            >Eliminar</Button>
            <ConfirmDialog
                isOpen={dialogOpen}
                type="danger"
                title="Eliminar usuario"
                confirmButtonColor="red-600"
                onClose={onConfirmDialogClose}
                onRequestClose={onConfirmDialogClose}
                onCancel={onConfirmDialogClose}
                onConfirm={handleConfirm}
            >
                <p>¿Estás seguro de que deseas eliminar este usuario?</p>
            </ConfirmDialog>
        </>
    )
}

const UserForm = forwardRef<FormikRef, UserForm>((props, ref) => {
    const {
        type,
        initialData = {
            first_name: '',
            last_name: '',
            email: '',
            password: '',
            repeat_password: '',
            role: '',
            apps: [],
            stores: []
        },
        onFormSubmit,
        onDiscard,
        onDelete,
    } = props

    const validationSchema = baseValidationSchema.shape({
        ...(type === 'new' && {
            password: Yup.string().required('Contraseña requerida'),
            repeat_password: Yup.string().required('Confirmar Contraseña requerida'),
        }),
    })

    return (
        <>
            <Formik
                innerRef={ref}
                initialValues={{
                    ...initialData,
                }}
                validationSchema={validationSchema}
                onSubmit={(values: FormModel, { setSubmitting }) => {
                    const formData = cloneDeep(values)
                    onFormSubmit?.(formData, setSubmitting)
                }}
            >
                {({ values, touched, errors, isSubmitting }) => (
                    <Form>
                        <FormContainer>
                            <div className="grid grid-cols-1 gap-4">
                                <BasicInformationFields
                                    values={values}
                                    touched={touched}
                                    errors={errors}
                                    typeForm={type}
                                />
                            </div>
                            <StickyFooter
                                className="-mx-8 px-8 flex items-center justify-between py-4"
                                stickyClass="border-t bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                            >
                                <div>
                                    {type === 'edit' && (
                                        <DeleteUserButton
                                            onDelete={onDelete as OnDelete}
                                        />
                                    )}
                                </div>
                                <div className="md:flex items-center">
                                    <Button
                                        size="sm"
                                        className="ltr:mr-3 rtl:ml-3"
                                        type="button"
                                        onClick={() => onDiscard?.()}
                                    >Cancelar</Button>
                                    <Button
                                        size="sm"
                                        variant="solid"
                                        loading={isSubmitting}
                                        icon={<AiOutlineSave />}
                                        type="submit"
                                    > {type === 'edit' ? 'Guardar' : 'Crear'}</Button>
                                </div>
                            </StickyFooter>
                        </FormContainer>
                    </Form>
                )}
            </Formik>
        </>
    )
})

UserForm.displayName = 'UserForm'

export default UserForm
