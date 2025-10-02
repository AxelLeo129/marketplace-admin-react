import AdaptableCard from '@/components/shared/AdaptableCard'
import Input from '@/components/ui/Input'
import { FormItem } from '@/components/ui/Form'
import { Field, FieldProps, FormikErrors, FormikTouched } from 'formik'
import Switcher from '@/components/ui/Switcher'
import { Coupon } from '../store'
import Radio from '@/components/ui/Radio/Radio'
import DatePicker from '@/components/ui/DatePicker'


type FormFieldsName = Coupon

type BasicInformationFields = {
    touched: FormikTouched<FormFieldsName>
    errors: FormikErrors<FormFieldsName>
    values: any,
    typeForm: string
}

const BasicInformationFields = (props: BasicInformationFields) => {
    const { values, touched, errors, typeForm } = props
    return (
        <AdaptableCard divider className="mb-4">
            {/* Scope */}
            <FormItem
                label="Alcance"
                invalid={(errors.scope && touched.scope) as boolean}
                errorMessage={errors.scope}
            >
                <Field
                    type="radio"
                    name="scope"
                    value="global"
                    className="mr-4"
                    defaultChecked
                    component={Radio}>Global</Field>
                <Field
                    type="radio"
                    name="scope"
                    value="code"
                    component={Radio}>Código</Field>
            </FormItem>
            {/* Código */}
            <FormItem
                label="Código"
                invalid={(errors.code && touched.code) as boolean}
                errorMessage={errors.code}
            >
                <Field
                    type="text"
                    autoComplete="off"
                    name="code"
                    placeholder="Código"
                    minLength={3}
                    component={Input}
                />
            </FormItem>
            {/* Nombre */}
            <FormItem
                label="Tipo"
                invalid={(errors.type && touched.type) as boolean}
                errorMessage={errors.type}
            >
                <Field
                    type="radio"
                    autoComplete="off"
                    name="type"
                    value="fixed"
                    className="mr-4"
                    defaultChecked
                    component={Radio}>Fijo</Field>
                <Field
                    type="radio"
                    autoComplete="off"
                    name="type"
                    value="percentage"
                    component={Radio}>Porcentaje</Field>
            </FormItem>
            {/* Valor */}
            <FormItem
                label="Valor"
                invalid={(errors.value && touched.value) as boolean}
                errorMessage={errors.value}
            >
                <Field
                    type="number"
                    autoComplete="off"
                    name="value"
                    placeholder="Valor"
                    min="0"
                    component={Input}
                />
            </FormItem>
            {/* Descuento máximo */}
            <FormItem
                label="Descuento máximo"
                invalid={(errors.max_discount && touched.max_discount) as boolean}
                errorMessage={errors.max_discount}
            >
                <Field
                    type="number"
                    autoComplete="off"
                    name="max_discount"
                    placeholder="Descuento máximo"
                    min="0"
                    component={Input}
                />
            </FormItem>
            {/* Descuento máximo */}
            <FormItem
                label="Valor mínimo de la orden"
                invalid={(errors.min_order_value && touched.min_order_value) as boolean}
                errorMessage={errors.min_order_value}
            >
                <Field
                    type="number"
                    autoComplete="off"
                    name="min_order_value"
                    placeholder="Valor mínimo de la orden"
                    min="0"
                    component={Input}
                />
            </FormItem>
            {/* Usos máximos */}
            <FormItem
                label="Usos máximos"
                invalid={(errors.max_uses && touched.max_uses) as boolean}
                errorMessage={errors.max_uses}
            >
                <Field
                    type="number"
                    autoComplete="off"
                    name="max_uses"
                    placeholder="Usos máximos"
                    min="0"
                    component={Input}
                />
            </FormItem>

            {/* Habilitado */}
            <FormItem
                label="Usos múltiples por usuario"
                invalid={errors.multiple_uses_per_user && touched.multiple_uses_per_user}
                errorMessage={errors.multiple_uses_per_user}
            >
                <div>
                    <Field
                        name="multiple_uses_per_user"
                        component={Switcher}
                    />
                </div>
            </FormItem>
            <FormItem
                label="Fecha de inicio"
                invalid={(errors.start_date && touched.start_date) as boolean}
                errorMessage={errors.start_date}
            >
                <Field name="start_date">
                    {({ field, form }: FieldProps) => (
                        <DatePicker
                            field={field}
                            form={form}
                            value={field.value ? new Date(field.value) : null}
                            placeholder="Fecha de inicio"
                            locale="es"
                            onChange={(date) => {
                                form.setFieldValue(field.name, date)
                            }}
                        />
                    )}
                </Field>
            </FormItem>
            <FormItem
                label="Fecha de expiración"
                invalid={(errors.end_date && touched.end_date) as boolean}
                errorMessage={errors.end_date}
            >
                <Field name="end_date">
                    {({ field, form }: FieldProps) => (
                        <DatePicker
                            field={field}
                            form={form}
                            value={field.value ? new Date(field.value) : null}
                            placeholder="Fecha de expiración"
                            locale="es"
                            onChange={(date) => {
                                form.setFieldValue(field.name, date)
                            }}
                        />
                    )}
                </Field>
            </FormItem>
        </AdaptableCard>
    )
}

export default BasicInformationFields
