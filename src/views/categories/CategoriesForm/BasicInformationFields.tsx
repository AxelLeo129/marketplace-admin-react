import AdaptableCard from '@/components/shared/AdaptableCard'
import Input from '@/components/ui/Input'
import { FormItem } from '@/components/ui/Form'
import { Field, FormikErrors, FormikTouched, FieldProps } from 'formik'
import Select from '@/components/ui/Select'
import CreatableSelect from 'react-select/creatable'

type FormFieldsName = {
    id: string
    order: number,
    name: string
    products: any[]
}

type BasicInformationFields = {
    touched: FormikTouched<FormFieldsName>
    errors: FormikErrors<FormFieldsName>
    values: any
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
    const { touched, errors, values, typeForm, products } = props

    return (
        <AdaptableCard divider className="mb-4">
            {/* Nombre */}
            {typeForm === 'edit' && (
                <FormItem
                label="No."
                invalid={(errors.order && touched.order) as boolean}
                errorMessage={errors.order}
            >
                <Field
                    type="text"
                    autoComplete="off"
                    name="order"
                    placeholder="No."
                    component={Input}
                />
            </FormItem>
            )}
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
            {/* Products */}
            {/* {typeForm === 'edit' && (
                <FormItem
                    label="Productos"
                    invalid={Boolean(errors.products && touched.products)}
                    errorMessage={errors.products as string}
                >
                    <Field name="products">
                        {({ field, form }: FieldProps<FormFieldsName>) => {
                            const combinedOptions = [...(products || [])];
                            const selectedOptions = values.products
                                .map((product: string | { _id: string; name: string }) => {
                                    if (typeof product === 'string') {
                                        const found = combinedOptions.find(p => p._id === product);
                                        return found ? { value: found._id, label: found.name } : null;
                                    }
                                    return { value: product._id, label: product.name };
                                })
                                .filter(Boolean);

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
                                    value={selectedOptions}
                                    onChange={(selectedOptions) => {
                                        form.setFieldValue(
                                            field.name,
                                            selectedOptions ? selectedOptions.map((o) => o.value) : []
                                        );
                                    }}
                                />
                            );
                        }}
                    </Field>
                </FormItem>
            )} */}
        </AdaptableCard>
    )
}

export default BasicInformationFields
