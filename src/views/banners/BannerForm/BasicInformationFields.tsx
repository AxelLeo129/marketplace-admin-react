import AdaptableCard from '@/components/shared/AdaptableCard'
import Input from '@/components/ui/Input'
import { FormItem } from '@/components/ui/Form'
import { Field, FieldProps, FormikErrors, FormikTouched } from 'formik'
import Select from '@/components/ui/Select'
import UploadFile from '@/components/shared/UploadFile'
import { useAppSelector } from '../store'

type FormFieldsName = {
    id: string
    name: string
    description: string
    store_id: string
    thumbnail_url: string
}

type BasicInformationFields = {
    touched: FormikTouched<FormFieldsName>
    errors: FormikErrors<FormFieldsName>
    values: any,
    typeForm: string,
    setFieldValue: (field: string, value: any) => void;
    storeList: any[]
}

const BasicInformationFields = (props: BasicInformationFields) => {
    const { values = { role: [] }, touched, errors, typeForm, setFieldValue, storeList } = props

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
                label="Descripción"
                invalid={(errors.description && touched.description) as boolean}
                errorMessage={errors.description}
            >
                <Field
                    type="text"
                    autoComplete="off"
                    name="description"
                    placeholder="Descripción"
                    component={Input}
                    textArea
                />
            </FormItem>
            {/* Tienda */}
                <FormItem
                    label="Tienda"
                    invalid={!!(errors.store_id && touched.store_id)}
                    errorMessage={errors.store_id as string}
                >
                    <Field name="store_id">
                        {({ field, form }: FieldProps) => {
                            const options = storeList.map((store: any) => ({
                                label: store.name,
                                value: store._id,
                            }));
                            const selectedOption = options.find(option => option.value === form.values.store_id) || null;
                            return (
                                <Select
                                    options={options}
                                    value={selectedOption}
                                    onChange={(selectedOption) => {
                                        form.setFieldValue(field.name, selectedOption?.value || "");
                                    }}
                                />
                            );
                        }}
                    </Field>
                </FormItem>

            {/* Imagen */}
            <FormItem label="Imagen" invalid={Boolean(errors.thumbnail_url && touched.thumbnail_url)} errorMessage={errors.thumbnail_url}>
                <UploadFile
                    imageUrl={values.thumbnail_url}
                    onFileChange={(fileUrl) => {
                        setFieldValue("thumbnail_url", fileUrl);
                    }}
                />
            </FormItem>
        </AdaptableCard>
    )
}

export default BasicInformationFields
