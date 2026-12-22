import { Formik, FieldArray } from "formik";
import * as Yup from "yup";
import SideItem from "./SideItem";
import ToggleableOptions from "./ToggleleableOptions";
import Button from "@/components/ui/Button";
import { AiOutlineSave } from "react-icons/ai";
import { FiEdit, FiTrash2, FiEye, FiEyeOff, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { updateProduct } from "../store/productEditSlice";
import get from "lodash/get";
import toLower from "lodash/toLower";
import Notification from '@/components/ui/Notification'
import toast from '@/components/ui/toast'
import { omit } from "lodash";

const popNotification = (keyword: string) => {
    toast.push(
        <Notification
            title={`${keyword} con éxito`}
            type="success"
            duration={2500}
        >
            Tienda {toLower(keyword)} con éxito
        </Notification>,
        {
            placement: 'top-center',
        }
    )
}

const SidesList = ({ initialSides, onAfterSave }: any) => {
    const getProductId = () => {
        const productId = location.pathname.substring(
            location.pathname.lastIndexOf('/') + 1
        )
        return productId;
    }

    const handleSubmit = async (values: any) => {
        try {
            const productId = getProductId()
            const success = await updateProduct(productId, {
                sides: values.sides.map((s: any) => {
                    const { isEditing, showOptions, options, ...rest } = s;
                    return {
                        ...omit(rest, 'id', '_id'),
                        options: (options || []).map((opt: any) => {
                            const { isEditing, ...optCleaned } = opt;
                            return omit(optCleaned, '_id');
                        })
                    };
                })
            });
            if (success) {
                popNotification('Actualizado')
                onAfterSave?.()
            }
        } catch (error) {
            toast.push(
                <Notification
                    title={'Error al actualizar'}
                    type="danger"
                    duration={2500}
                >
                    {get(error, 'response.data.error')}
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    };

    return (
        <Formik
            initialValues={{
                sides: initialSides.map((s: any) => ({
                    ...s,
                    isEditing: false,
                    showOptions: false,
                    options: (s.options || []).map((opt: any) => ({
                        ...opt,
                        isEditing: false
                    }))
                }))
            }}
            enableReinitialize
            validationSchema={Yup.object().shape({
                sides: Yup.array().of(
                    Yup.object().shape({
                        name: Yup.string().required("Requerido"),
                        description: Yup.string().required("Requerido"),
                        limit: Yup.number().required("Requerido"),
                        required: Yup.boolean(),
                        options: Yup.array().of(
                            Yup.object().shape({
                                name: Yup.string().required("Requerido"),
                                price: Yup.number().min(0, "El precio no puede ser negativo").required("Requerido"),
                            })
                        ),
                        isEditing: Yup.boolean(),
                        showOptions: Yup.boolean(),
                    })
                ),
            })}
            onSubmit={handleSubmit}
        >
            {({ values, handleSubmit, setFieldValue, submitForm }) => (
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Contenedor principal */}
                    <div className="space-y-6">
                        {/* Agrupamos los acompañantes en filas */}
                        {values.sides.reduce((rows: any[][], side: any, index: number) => {
                            if (index % 4 === 0) rows.push([]);
                            rows[rows.length - 1].push({ side, index });
                            return rows;
                        }, []).map((row: any, rowIndex: any) => (
                            <div key={`row-${rowIndex}`} className="space-y-4">
                                {/* Fila de cards */}
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {row.map(({ side, index }: any) => (
                                        <div
                                            key={side._id || index}
                                            className="rounded-lg border bg-white shadow-xs overflow-hidden"
                                        >
                                            {/* Header */}
                                            <div className="flex justify-between items-center p-3 border-b bg-gray-50">
                                                <h4 className="font-semibold text-gray-800 truncate">
                                                    {side.name || "Nuevo Acompañante"}
                                                </h4>
                                                <div className="flex space-x-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const newSides = values.sides.map((s: any, i: any) => ({
                                                                ...s,
                                                                showOptions: i === index ? !s.showOptions : false
                                                            }));
                                                            setFieldValue('sides', newSides);
                                                        }}
                                                        className="text-gray-500 hover:text-blue-600 transition-colors"
                                                        title={side.showOptions ? "Ocultar opciones" : "Mostrar opciones"}
                                                    >
                                                        {side.showOptions ? <FiChevronUp size={18} /> : <FiChevronDown size={18} />}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => setFieldValue(`sides[${index}].isEditing`, !side.isEditing)}
                                                        className={`transition-colors ${side.isEditing ? 'text-yellow-600' : 'text-gray-500 hover:text-yellow-600'}`}
                                                        title={side.isEditing ? "Cerrar edición" : "Editar"}
                                                    >
                                                        <FiEdit size={16} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            if (window.confirm("¿Eliminar este acompañante?")) {
                                                                const arrayHelpers = {
                                                                    remove: (idx: number) => {
                                                                        const newSides = [...values.sides];
                                                                        newSides.splice(idx, 1);
                                                                        setFieldValue('sides', newSides);
                                                                    }
                                                                };
                                                                arrayHelpers.remove(index);
                                                            }
                                                        }}
                                                        className="text-gray-500 hover:text-red-600 transition-colors"
                                                        title="Eliminar"
                                                    >
                                                        <FiTrash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Body - Información básica */}
                                            <div className="p-3 space-y-2">
                                                {side.isEditing ? (
                                                    <SideItem index={index} />
                                                ) : (
                                                    <>
                                                        <div className="text-sm">
                                                            <span className="font-semibold text-gray-600">Descripción:</span>
                                                            <p className="text-gray-800 mt-1">{side.description || "Sin descripción"}</p>
                                                        </div>

                                                        <div className="flex justify-between text-sm">
                                                            <div>
                                                                <span className="font-semibold text-gray-600">Límite:</span>
                                                                <span className="ml-1 text-gray-800">{side.limit}</span>
                                                            </div>
                                                            <div>
                                                                <span className="font-semibold text-gray-600">Requerido:</span>
                                                                <span className="ml-1 text-gray-800">
                                                                    {side.required ? "Sí" : "No"}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Panel de opciones para la fila (si alguna card tiene showOptions) */}
                                {row.some(({ side }: any) => side.showOptions) && (
                                    <div className="bg-gray-50 p-4 rounded-lg border shadow-xs">
                                        {row.map(({ side, index }: any) => (
                                            side.showOptions && (
                                                <div key={`options-${side._id || index}`} className="mb-6 last:mb-0">
                                                    <div className="flex items-center justify-between mb-3">
                                                        <h5 className="font-medium text-gray-700">
                                                            Opciones para: <span className="text-blue-600">{side.name}</span>
                                                        </h5>
                                                        <button
                                                            type="button"
                                                            onClick={() => setFieldValue(`sides[${index}].showOptions`, false)}
                                                            className="text-gray-500 hover:text-gray-700 text-sm flex items-center"
                                                        >
                                                            <FiEyeOff size={14} className="mr-1" /> Ocultar
                                                        </button>
                                                    </div>
                                                    <ToggleableOptions index={index} />
                                                </div>
                                            )
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Botón para agregar nuevo acompañante */}
                    <div className="mt-4">
                        <Button
                            type="button"
                            variant="twoTone"
                            onClick={() => {
                                const newSides = [...values.sides, {
                                    id: Date.now(),
                                    name: "",
                                    description: "",
                                    limit: 1,
                                    required: false,
                                    options: [],
                                    isEditing: true,
                                    showOptions: true
                                }];
                                setFieldValue('sides', newSides);
                            }}
                            size="sm"
                        >
                            Agregar Acompañante
                        </Button>
                    </div>

                    {/* Botón para guardar cambios */}
                    <div className="mt-6 flex justify-end">
                        <Button
                            type="button"
                            onClick={() => {
                                submitForm().catch((errors) => {
                                    const hasPriceError =
                                        errors &&
                                        Array.isArray(errors.sides) &&
                                        errors.sides.some(
                                            (sideError: { options?: { price?: string }[] }) =>
                                                sideError &&
                                                Array.isArray(sideError.options) &&
                                                sideError.options.some(
                                                    (optionError: { price?: string }) =>
                                                        optionError && typeof optionError.price === 'string'
                                                )
                                        );

                                    if (hasPriceError) {
                                        toast.push(
                                            <Notification
                                                title={'Precio inválido'}
                                                type="warning"
                                                duration={4000}
                                            >
                                                El precio de una opción no puede ser negativo. Por favor, corríjalo.
                                            </Notification>,
                                            {
                                                placement: 'top-center',
                                            }
                                        )
                                    }
                                })
                            }}
                            icon={<AiOutlineSave />}
                            variant="solid"
                            size="md"
                        >
                            Guardar Cambios
                        </Button>
                    </div>
                </form>
            )}
        </Formik>
    );
};

export default SidesList;