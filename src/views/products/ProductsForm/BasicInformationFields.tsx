import AdaptableCard from "@/components/shared/AdaptableCard";
import Input from "@/components/ui/Input";
import { FormItem } from "@/components/ui/Form";
import { Field, FieldProps, FormikErrors, FormikTouched } from 'formik'
import Select from '@/components/ui/Select'
import UploadFile from "@/components/shared/UploadFile";
import Switcher from "@/components/ui/Switcher";
import { get } from "lodash";

type FormFieldsName = {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
    thumbnail: string;
    price: number;
    has_offer: boolean;
    sale_price: number;
    is_new: boolean;
    sides: Record<string, unknown>[];
    category_id?: string;
};

type BasicInformationFieldsProps = {
    touched: FormikTouched<FormFieldsName>;
    errors: FormikErrors<FormFieldsName>;
    values: FormFieldsName;
    setFieldValue: (field: string, value: any) => void;
    typeForm: string;
    categoryList: any[];
    currentCategory?: any;
    submitCount: number;
};

const BasicInformationFields = (props: BasicInformationFieldsProps) => {
    const { values, touched, errors, typeForm, setFieldValue, categoryList, currentCategory, submitCount } = props
    const hasOffer = values.has_offer
    return (
        <AdaptableCard divider className="mb-4">
            {/* Nombre */}
            <FormItem label="Nombre" invalid={Boolean(errors.name && touched.name)} errorMessage={errors.name}>
                <Field type="text" autoComplete="off" name="name" placeholder="Nombre" component={Input} />
            </FormItem>
            {/* Descripción */}
            <FormItem label="Descripción" invalid={Boolean(errors.description && touched.description)} errorMessage={errors.description}>
                <Field type="text" autoComplete="off" name="description" placeholder="Descripción" component={Input} textArea />
            </FormItem>
            {/* Categoria */}
            <FormItem
                label="Categoría"
                invalid={!!((errors.category_id && touched.category_id) || (errors.category_id && submitCount > 0))}
                errorMessage={errors.category_id as string}
            >
                <Field name="category_id">
                    {({ field, form }: FieldProps) => {
                        const options = categoryList.map((store: any) => ({
                            label: store.name,
                            value: store._id,
                        }));
                        const selectedOption = options.find(option =>
                            option.value === (form.values.category_id || currentCategory?._id)
                        ) || null;
                        return (
                            <Select
                                options={options}
                                value={selectedOption}
                                onChange={(selectedOption) => {
                                    form.setFieldValue(field.name, selectedOption?.value || "");
                                }}
                                onBlur={() => form.setFieldTouched(field.name, true)}
                            />
                        );
                    }}
                </Field>
            </FormItem>
            {/* Price */}
            <FormItem label="Precio" invalid={errors.price && touched.price} errorMessage={errors.price}>
                <Field type="number" autoComplete="off" name="price" placeholder="Precio" component={Input} />
            </FormItem>
            {/* Has Offer */}
            {typeForm === 'edit' && (
                <FormItem label="Tiene Oferta" invalid={errors.has_offer && touched.has_offer} errorMessage={errors.has_offer}>
                    <div><Field name="has_offer" component={Switcher} /></div>
                </FormItem>
            )}
            {/* Sale Price */}
            {hasOffer && typeForm === 'edit' && (
                <FormItem label="Precio de Oferta" invalid={errors.sale_price && touched.sale_price} errorMessage={errors.sale_price}>
                    <Field type="number" autoComplete="off" name="sale_price" placeholder="Precio de oferta" component={Input} />
                </FormItem>
            )}
            {/* Is New */}
            {typeForm === 'edit' && (
                <FormItem label="Es nuevo" invalid={errors.is_new && touched.is_new} errorMessage={errors.is_new}>
                    <div><Field name="is_new" component={Switcher} /></div>
                </FormItem>
            )}
            {/* Imagen */}
            <FormItem label="Imagen" invalid={Boolean(errors.thumbnail && touched.thumbnail)} errorMessage={errors.thumbnail}>
                <UploadFile
                    imageUrl={values.thumbnail}
                    onFileChange={(fileUrl) => setFieldValue("thumbnail", fileUrl)}
                />
            </FormItem>
            {/* Enabled */}
            {typeForm === 'edit' && (
                <FormItem label="Habilitar tienda" invalid={errors.enabled && touched.enabled} errorMessage={errors.enabled}>
                    <div><Field name="enabled" component={Switcher} /></div>
                </FormItem>
            )}
        </AdaptableCard>
    );
};

export default BasicInformationFields;
