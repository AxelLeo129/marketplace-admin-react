import AdaptableCard from '@/components/shared/AdaptableCard'
import Input from '@/components/ui/Input'
import { FormItem } from '@/components/ui/Form'
import { Field, FieldProps, FormikErrors, FormikTouched } from 'formik'
import Select from '@/components/ui/Select'
import CreatableSelect from 'react-select/creatable'

type Option = {
    value: string
    label?: string
    type: string
    actualValue?: string
}

type FormModel = {
    input: string
    select: string
    multipleSelect: string[]
    date: Date | null
    time: Date | null
    singleCheckbox: boolean
    multipleCheckbox: Array<string | number>
    radio: string
    switcher: boolean
    segment: string[];
    upload: File[];
}

type FormFieldsName = {
    name: string
    description: string
    pages: []
}

type BasicInformationFields = {
    touched: FormikTouched<FormFieldsName>
    errors: FormikErrors<FormFieldsName>
    values: any,
    pageList: any[]
}

const BasicInformationFields = (props: BasicInformationFields) => {
    const { values = { role: [] }, touched, errors, pageList } = props
    return (
        <AdaptableCard divider className="mb-4">
            {/* Nombre */}
            <FormItem
                asterisk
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
            {/* Descripcion */}
            <FormItem
                label="Descripcion"
                invalid={(errors.description && touched.description) as boolean}
                errorMessage={errors.description}
            >
                <Field
                    type="text"
                    autoComplete="off"
                    name="description"
                    placeholder="Descripcion"
                    component={Input}
                />
            </FormItem>
            {/* Recursos */}
            <FormItem
                label="Páginas"
                invalid={Boolean(
                    errors.pages &&
                    touched.pages
                )}
                errorMessage={errors.pages as string}
            >
                <Field name="pages">
                    {({ field, form }: FieldProps<FormFieldsName>) => {
                        const combinedOptions = [
                            ...pageList
                        ];

                        return (
                            <Select<Option, true>
                                isMulti
                                componentAs={CreatableSelect}
                                field={field}
                                form={form}
                                options={combinedOptions.map((item) => ({
                                    value: item._id,
                                    label: item.name,
                                    type: item.type
                                }))}
                                value={values.pages.map((selectedItem: any) => ({
                                    value: selectedItem._id,
                                    label: selectedItem.name
                                }))}
                                onChange={(selectedOptions) => {
                                    form.setFieldValue(
                                        field.name,
                                        selectedOptions.map((o) => ({
                                            _id: o.value,
                                            name: o.label
                                        }))
                                    );
                                }}
                            />
                        );
                    }}
                </Field>
            </FormItem>
        </AdaptableCard>
    )
}

export default BasicInformationFields
