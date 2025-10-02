import AdaptableCard from '@/components/shared/AdaptableCard'
import Input from '@/components/ui/Input'
import { FormItem } from '@/components/ui/Form'
import { Field, FieldProps, FormikErrors, FormikTouched } from 'formik'
import Select from '@/components/ui/Select'
import { apps } from '../PageList'

type FormFieldsName = {
    id: string
    name: string
    app: string
    pattern: string
    enabled: boolean
    type: string
}

type BasicInformationFields = {
    touched: FormikTouched<FormFieldsName>
    errors: FormikErrors<FormFieldsName>
    values: any,
    typeForm: string
}



const BasicInformationFields = (props: BasicInformationFields) => {
    const { values = { role: [] }, touched, errors, typeForm } = props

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
            {/* Apellido */}
            <FormItem
                label="Patron"
                invalid={(errors.pattern && touched.pattern) as boolean}
                errorMessage={errors.pattern}
            >
                <Field
                    type="text"
                    autoComplete="off"
                    name="pattern"
                    placeholder="Patron"
                    component={Input}
                />
            </FormItem>
            <FormItem
                label="App"
                invalid={
                    (errors.app && touched.app) as unknown as boolean
                }
                errorMessage={errors.app as string}
            >
                <Field name="app">
                    {({ field, form }: FieldProps) => (
                        <Select
                            field={field}
                            form={form}
                            options={apps}
                            value={apps.filter(
                                (option) =>
                                    option.value._id ===
                                    values.app
                            )}
                            onChange={(option) =>
                                form.setFieldValue(
                                    field.name,
                                    option?.value._id || ''
                                )
                            }
                        />
                    )}
                </Field>
            </FormItem>
        </AdaptableCard>
    )
}

export default BasicInformationFields
