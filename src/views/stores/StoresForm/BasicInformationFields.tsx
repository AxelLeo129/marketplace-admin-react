import AdaptableCard from "@/components/shared/AdaptableCard";
import Input from "@/components/ui/Input";
import { FormItem } from "@/components/ui/Form";
import { Field, FormikErrors, FormikTouched } from "formik";
import UploadFile from "@/components/shared/UploadFile";
import Switcher from "@/components/ui/Switcher";

type FormFieldsName = {
    id: string;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
    image_url: string;
    enabled: boolean;
    rating: number;
    delivery_time_minutes: number;
    average_price_per_person: number;
};

type BasicInformationFieldsProps = {
    touched: FormikTouched<FormFieldsName>;
    errors: FormikErrors<FormFieldsName>;
    values: FormFieldsName;
    setFieldValue: (field: string, value: any) => void;
    typeForm: string;
};

const BasicInformationFields = (props: BasicInformationFieldsProps) => {
    const { values, touched, errors, typeForm, setFieldValue } = props
    return (
        <AdaptableCard divider className="mb-4">
            {/* Nombre */}
            <FormItem label="Nombre" invalid={Boolean(errors.name && touched.name)} errorMessage={errors.name}>
                <Field type="text" autoComplete="off" name="name" placeholder="Nombre" component={Input} />
            </FormItem>
            {/* Direccion */}
            {typeForm === 'edit' && (
                <FormItem label="Dirección" invalid={Boolean(errors.address && touched.address)} errorMessage={errors.address}>
                    <Field type="text" autoComplete="off" name="address" placeholder="Dirección" component={Input} />
                </FormItem>
            )}
            {/* Latitud */}
            {typeForm === 'edit' && (
                <FormItem label="Latitud" invalid={Boolean(errors.latitude && touched.latitude)} errorMessage={errors.latitude}>
                    <Field type="number" autoComplete="off" name="latitude" placeholder="Latitud" component={Input} />
                </FormItem>
            )}
            {/* Longitud */}
            {typeForm === 'edit' && (
                <FormItem label="Longitud" invalid={Boolean(errors.longitude && touched.longitude)} errorMessage={errors.longitude}>
                    <Field type="number" autoComplete="off" name="longitude" placeholder="Longitud" component={Input} />
                </FormItem>
            )}
            {/* Enabled */}
            {typeForm === 'edit' && (
                <FormItem
                    label="Habilitar tienda"
                    invalid={errors.enabled && touched.enabled}
                    errorMessage={errors.enabled}
                >
                    <div>
                        <Field
                            name="enabled"
                            component={Switcher}
                        />
                    </div>
                </FormItem>
            )}
            {/* Raiting */}
            {typeForm === 'edit' && (
                <FormItem
                    label="Raiting"
                    invalid={errors.rating && touched.rating}
                    errorMessage={errors.rating}
                >
                    <Field
                        type="number"
                        autoComplete="off"
                        name="rating"
                        placeholder="Raiting"
                        component={Input}
                    />
                </FormItem>
            )}
            {/* Delivery Time Minutes */}
            {typeForm === 'edit' && (
                <FormItem
                    label="Tiempo de entrega"
                    invalid={errors.delivery_time_minutes && touched.delivery_time_minutes}
                    errorMessage={errors.delivery_time_minutes}
                >
                    <Field
                        type="number"
                        autoComplete="off"
                        name="delivery_time_minutes"
                        placeholder="Tiempo de entrega"
                        component={Input}
                    />
                </FormItem>
            )}
            {/* Average Price Per Person */}
            {typeForm === 'edit' && (
                <FormItem
                    label="Precio promedio"
                    invalid={errors.average_price_per_person && touched.average_price_per_person}
                    errorMessage={errors.average_price_per_person}
                >
                    <Field
                        type="number"
                        autoComplete="off"
                        name="average_price_per_person"
                        placeholder="Precio promedio"
                        component={Input}
                    />
                </FormItem>
            )}
            {/* Imagen */}
            <FormItem label="Imagen" invalid={Boolean(errors.image_url && touched.image_url)} errorMessage={errors.image_url}>
                <UploadFile
                    imageUrl={values.image_url}
                    onFileChange={(fileUrl) => setFieldValue("image_url", fileUrl)}
                />
            </FormItem>
        </AdaptableCard>
    );
};

export default BasicInformationFields;
