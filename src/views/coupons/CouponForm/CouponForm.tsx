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
import { Coupon } from '../store'
import get from 'lodash/get'

// eslint-disable-next-line  @typescript-eslint/no-explicit-any
type FormikRef = FormikProps<any>

type InitialData = Coupon

export type FormModel = InitialData

export type SetSubmitting = (isSubmitting: boolean) => void

export type OnDeleteCallback = React.Dispatch<React.SetStateAction<boolean>>

type OnDelete = (id: string, callback: OnDeleteCallback) => void

type CouponForm = {
    initialData?: InitialData
    type: 'edit' | 'new'
    validationSchema?: any,
    onDiscard?: () => void
    onDelete?: OnDelete
    onFormSubmit: (formData: FormModel, setSubmitting: SetSubmitting) => void
}

export const validationSchema = Yup.object().shape({
    value: Yup.number()
        .required('Valor requerido')
        .min(0, 'El valor no puede ser negativo'),
    max_discount: Yup.number()
        .required('Descuento máximo requerido')
        .min(0, 'El valor no puede ser negativo'),
    min_order_value: Yup.number()
        .required('Valor mínimo de la orden requerido')
        .min(0, 'El valor no puede ser negativo'),
    max_uses: Yup.number()
        .required('Usos máximos requerido')
        .min(0, 'El valor no puede ser negativo'),
    start_date: Yup.string()
        .required('Fecha de inicio requerida'),
    end_date: Yup.string()
        .required('Fecha de expiración requerida')
        .test(
            'is-after-start',
            'La fecha de expiración debe ser posterior a la fecha de inicio',
            function (value) {
                const { start_date } = this.parent;
                return !start_date || !value || new Date(value) >= new Date(start_date);
            }
        ),
    code: Yup.string()
        .required('Código requerido')
        .min(3, 'El código debe tener al menos 3 caracteres')
});


const DeleteCouponButton = ({ id, onDelete }: { id: string, onDelete: OnDelete }) => {
    const [dialogOpen, setDialogOpen] = useState(false)

    const onConfirmDialogOpen = () => {
        setDialogOpen(true)
    }

    const onConfirmDialogClose = () => {
        setDialogOpen(false)
    }

    const handleConfirm = () => {
        onDelete?.(id, setDialogOpen)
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

const CouponForm = forwardRef<FormikRef, CouponForm>((props, ref) => {
    const {
        type,
        initialData = {
            scope: 'global',
            type: 'fixed',
        },
        onFormSubmit,
        onDiscard,
        onDelete,
    } = props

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
                                        <DeleteCouponButton
                                            id={get(initialData, '_id') || ''}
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

CouponForm.displayName = 'CouponForm'

export default CouponForm
