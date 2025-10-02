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
import { Availability } from '../store/catalogsListSlice'
import { useAppSelector } from '../store'
import AdaptableCard from '@/components/shared/AdaptableCard'
import { useAppSelector as useAppSelectorStore } from '../../stores/store/'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FormikRef = FormikProps<any>

type InitialData = {
    name?: string
    availability?: Availability[]
    enabled?: boolean
}

export type FormModel = InitialData

export type SetSubmitting = (isSubmitting: boolean) => void

export type OnDeleteCallback = React.Dispatch<React.SetStateAction<boolean>>

type OnDelete = (callback: OnDeleteCallback) => void

type CatalogFormProps = {
    initialData?: InitialData
    type: 'edit' | 'new'
    onDiscard?: () => void
    onDelete?: OnDelete
    onFormSubmit: (formData: FormModel, setSubmitting: SetSubmitting) => void
}

const validationSchema = Yup.object().shape({
    name: Yup.string().required('Nombre requerido')
})

const DeleteCatalogButton = ({ onDelete }: { onDelete: OnDelete }) => {
    const [dialogOpen, setDialogOpen] = useState(false)

    const onConfirmDialogOpen = () => setDialogOpen(true)
    const onConfirmDialogClose = () => setDialogOpen(false)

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
            >
                Eliminar
            </Button>
            <ConfirmDialog
                isOpen={dialogOpen}
                type="danger"
                title="Eliminar catálogo"
                confirmButtonColor="red-600"
                onClose={onConfirmDialogClose}
                onRequestClose={onConfirmDialogClose}
                onCancel={onConfirmDialogClose}
                onConfirm={handleConfirm}
            >
                <p>¿Estás seguro de que deseas eliminar este catálogo?</p>
            </ConfirmDialog>
        </>
    )
}

const CatalogForm = forwardRef<FormikRef, CatalogFormProps>((props, ref) => {
    const { storeList } = useAppSelector((state) => state.catalogList.data)
    const { products } = useAppSelectorStore((state) => state.storeList.data);
    const {
        type,
        initialData = { name: '', availability: [] },
        onFormSubmit,
        onDiscard,
        onDelete,
    } = props

    return (
        <AdaptableCard className="h-full p-4">
            <h2 className="text-lg font-semibold mb-4">
                {type === 'edit' ? 'Editar Catálogo' : 'Nuevo Catálogo'}
            </h2>
            <Formik
                innerRef={ref}
                initialValues={initialData}
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting }) => {
                    const formData: Record<string, any> = {}
                    Object.keys(values).forEach((key) => {
                        const initialValue = initialData[key as keyof InitialData]
                        const currentValue = values[key as keyof InitialData]

                        const isDifferent = JSON.stringify(initialValue) !== JSON.stringify(currentValue)

                        if (isDifferent) {
                            formData[key] = currentValue
                        }
                    })

                    if ((initialData as any)._id) {
                        formData._id = (initialData as any)._id
                    }

                    onFormSubmit?.(formData, setSubmitting)
                }}
            >
                {({ values, touched, errors, isSubmitting, setFieldValue }) => (
                    <Form>
                        <FormContainer>
                            <div className="grid grid-cols-1 gap-4">
                                <BasicInformationFields
                                    values={values}
                                    touched={touched}
                                    errors={errors}
                                    storeList={storeList}
                                    setFieldValue={setFieldValue}
                                    typeForm={type}
                                    products={products || []}
                                />
                            </div>
                            <StickyFooter className="-mx-8 px-8 flex items-center justify-between py-4">
                                <div>
                                    {type === 'edit' && (
                                        <DeleteCatalogButton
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
                                    >
                                        Cancelar
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="solid"
                                        loading={isSubmitting}
                                        icon={<AiOutlineSave />}
                                        type="submit"
                                    >
                                        {type === 'edit' ? 'Guardar' : 'Crear'}
                                    </Button>
                                </div>
                            </StickyFooter>
                        </FormContainer>
                    </Form>
                )}
            </Formik>
        </AdaptableCard>
    )
})

CatalogForm.displayName = 'CatalogForm'

export default CatalogForm
