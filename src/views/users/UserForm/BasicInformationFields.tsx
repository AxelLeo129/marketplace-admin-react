import AdaptableCard from '@/components/shared/AdaptableCard'
import Input from '@/components/ui/Input'
import { FormItem } from '@/components/ui/Form'
import { Field, FieldProps, FormikErrors, FormikTouched } from 'formik'
import Select from '@/components/ui/Select'
import Switcher from '@/components/ui/Switcher'
import CreatableSelect from 'react-select/creatable'
import { apps } from '@/views/pages/PageList'
import { useAppSelector } from '../store'

type Option = {
    value: string
    label?: string
    actualValue?: string
}

type FormFieldsName = {
    first_name: string
    last_name: string
    email: string
    phone: string
    password: string
    repeat_password: string
    enabled: boolean
    role: string
    apps: string[]
    stores: string[]
}

type BasicInformationFields = {
    touched: FormikTouched<FormFieldsName>
    errors: FormikErrors<FormFieldsName>
    values: any,
    typeForm: string
}

export const roles = [
    {
        value: {
            _id: "67a1e8d44ad3d4025793363a",
            name: "customer"
        },
        label: "Customer"
    },
    {
        value: {
            _id: "67a1e8d44ad3d40257933638",
            name: "dev-admin"
        },
        label: "Dev Admin"
    },
    {
        value: {
            _id: "67a1e8d44ad3d40257933639",
            name: "stores-admin"
        },
        label: "Stores Admin"
    },
    {
        value: {
            _id: "67cb0e1db6f42ea85e0b1cf1",
            name: "store-admin"
        },
        label: "Store Admin"
    }
]

const BasicInformationFields = (props: BasicInformationFields) => {
    const { values, touched, errors, typeForm } = props
    const isStoreAdmin = values.role ? values.role === roles.find(role => role.value.name === "store-admin")?.value._id : false;
    const { storeList } = useAppSelector((state) => state.userList.data);
    return (
        <AdaptableCard divider className="mb-4">
            {/* Nombre */}
            <FormItem
                label="Nombre"
                invalid={(errors.first_name && touched.first_name) as boolean}
                errorMessage={errors.first_name}
            >
                <Field
                    type="text"
                    autoComplete="off"
                    name="first_name"
                    placeholder="Nombre"
                    component={Input}
                />
            </FormItem>
            {/* Apellido */}
            <FormItem
                label="Apellido"
                invalid={(errors.last_name && touched.last_name) as boolean}
                errorMessage={errors.last_name}
            >
                <Field
                    type="text"
                    autoComplete="off"
                    name="last_name"
                    placeholder="Apellido"
                    component={Input}
                />
            </FormItem>
            {/* Correo */}
            <FormItem
                label="Correo"
                invalid={(errors.email && touched.email) as boolean}
                errorMessage={errors.email}
            >
                <Field
                    type="text"
                    autoComplete="off"
                    name="email"
                    placeholder="Correo"
                    component={Input}
                />
            </FormItem>
            {/* Numero de celular */}
            <FormItem
                label="Teléfono"
                invalid={(errors.phone && touched.phone) as boolean}
                errorMessage={errors.phone}
            >
                <Field
                    type="text"
                    autoComplete="off"
                    name="phone"
                    placeholder="Teléfono"
                    component={Input}
                />
            </FormItem>
            {/* Contraseña */}
            {typeForm === 'new' && (
                <FormItem
                    label="Contraseña"
                    invalid={(errors.password && touched.password) as boolean}
                    errorMessage={errors.password}
                >
                    <Field
                        type="password"
                        autoComplete="off"
                        name="password"
                        placeholder="Contraseña"
                        component={Input}
                    />
                </FormItem>
            )}
            {/* Confirmar Contraseña */}
            {typeForm === 'new' && (
                <FormItem
                    label="Confirmar Contraseña"
                    invalid={(errors.repeat_password && touched.repeat_password) as boolean}
                    errorMessage={errors.repeat_password}
                >
                    <Field
                        type="password"
                        autoComplete="off"
                        name="repeat_password"
                        placeholder="Confirmar Contraseña"
                        component={Input}
                    />
                </FormItem>
            )}
            {/* Habilitado */}
            {typeForm === 'edit' && (
                <FormItem
                    label="Habilitar usuario"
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
            {/* Rol */}
            <FormItem
                label="Rol"
                invalid={
                    (errors.role && touched.role) as unknown as boolean
                }
                errorMessage={errors.role as string}
            >
                <Field name="role">
                    {({ field, form }: FieldProps) => (
                        <Select
                            field={field}
                            form={form}
                            options={roles}
                            value={roles.find((option) => option.value._id === (form.values.role?._id || form.values.role)) || null}
                            onChange={(option) => form.setFieldValue(field.name, option?.value._id || "")}
                        />
                    )}
                </Field>
            </FormItem>
            {/* Apps */}
            <FormItem
                label="Aplicaciones"
                invalid={Boolean(errors.apps && touched.apps)}
                errorMessage={errors.apps as string}
            >
                <Field name="apps">
                    {({ field, form }: FieldProps<FormFieldsName>) => {
                        return (
                            <Select<Option, true>
                                isMulti
                                componentAs={CreatableSelect}
                                field={field}
                                form={form}
                                options={apps.map((item) => ({
                                    value: item.value.name,
                                    label: item.label,
                                }))}
                                value={(values.apps || []).map((selectedItem: any) => ({
                                    value: selectedItem,
                                    label: apps.find((app) => app.value.name === selectedItem)?.label || "",
                                }))}
                                onChange={(selectedOptions) => {
                                    form.setFieldValue(
                                        field.name,
                                        selectedOptions.map((o) => o.value)
                                    );
                                }}
                            />
                        );
                    }}
                </Field>
            </FormItem>

            {/* Stores */}
            {isStoreAdmin && (
                <FormItem
                    label="Tiendas"
                    invalid={Boolean(errors.stores && touched.stores)}
                    errorMessage={errors.stores as string}
                >
                    <Field name="stores">
                        {({ field, form }: FieldProps<FormFieldsName>) => {
                            const selectedStores = (values.stores || []).map((storeId: string) =>
                                storeList.find((store) => store._id === storeId)
                            ).filter((store: any) => store);

                            return (
                                <Select<Option, true>
                                    isMulti
                                    componentAs={CreatableSelect}
                                    field={field}
                                    form={form}
                                    options={(storeList || []).map((item) => ({
                                        value: item._id,
                                        label: item.name,
                                    }))}
                                    value={selectedStores.map((store: any) => ({
                                        value: store._id,
                                        label: store.name,
                                    }))}
                                    onChange={(selectedOptions) => {
                                        form.setFieldValue(
                                            field.name,
                                            selectedOptions.map((o) => o.value)
                                        );
                                    }}
                                />
                            );
                        }}
                    </Field>
                </FormItem>


            )}
        </AdaptableCard>
    )
}

export default BasicInformationFields
