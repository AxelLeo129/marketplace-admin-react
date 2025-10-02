import AdaptableCard from '@/components/shared/AdaptableCard'
import Input from '@/components/ui/Input'
import { FormItem } from '@/components/ui/Form'
import { Field, FormikErrors, FormikTouched, FieldProps } from 'formik'
import { Availability } from '../store/catalogsListSlice'
import AvailabilitySelector from '@/components/ui/AvailabilitySelector/AvailabilitySelector'
import Select from '@/components/ui/Select'
import CreatableSelect from 'react-select/creatable'

type FormFieldsName = {
    id: string
    name?: string
    availability?: Availability[]
    enabled?: boolean,
    products?: string[]
}

type BasicInformationFields = {
    touched: FormikTouched<FormFieldsName>
    errors: FormikErrors<FormFieldsName>
    values: any
    storeList: any[]
    setFieldValue: (field: string, value: any) => void
    typeForm: string;
    products?: any[];
}

type Option = {
    value: string
    label?: string
    type: string
    actualValue?: string
}

const BasicInformationFields = (props: BasicInformationFields) => {
    const { touched, errors, values, setFieldValue, typeForm, products } = props
    return (
        <AdaptableCard divider className="mb-4">
            {/* Nombre */}
            <FormItem
                label="Nombre"
                invalid={(errors.name && touched.name) as boolean}
                errorMessage={errors.name}
            >
                <Field
                    type="text"
                    autoComplete="off"
                    name="name"
                    placeholder="Nombre"
                    component={Input}
                />
            </FormItem>
            {/* AvailabilitySelector */}
            {typeForm === 'edit' && (
                <FormItem
                    label="Disponibilidad"
                    invalid={!!(errors.availability && touched.availability)}
                    errorMessage={errors.availability as string}
                >
                    <AvailabilitySelector
                        values={values}
                        setFieldValue={setFieldValue}
                    />
                </FormItem>
            )}
            {/* Los productos ahora se gestionan en un tab separado */}
        </AdaptableCard>
    )
}

export default BasicInformationFields
