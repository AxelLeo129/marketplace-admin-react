import { FieldArray, Field, ErrorMessage } from 'formik'
import Button from '@/components/ui/Button'
import { FormItem } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { FiEdit, FiTrash2 } from 'react-icons/fi';

const ToggleableOptions = ({ index }: { index: number }) => {
    return (
        <div className="mt-2">
            <FieldArray name={`sides.${index}.options`}>
                {({ push, remove, form }) => {
                    const options = form.values.sides[index].options || []
                    return (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {options.map((opt: any, optIndex: number) => {
                                    const optionPath = `sides.${index}.options.${optIndex}`;
                                    const isEditing = opt.isEditing;

                                    return (
                                        <div key={optIndex} className="border p-3 rounded-lg shadow-sm bg-white hover:shadow-md transition-shadow">
                                            {isEditing ? (
                                                <div className="space-y-3">
                                                    <FormItem label="Nombre de opción" className="mb-3">
                                                        <Field
                                                            name={`${optionPath}.name`}
                                                            className="form-input"
                                                            placeholder="Nombre de opción"
                                                            component={Input}
                                                        />
                                                    </FormItem>
                                                    <FormItem label="Precio" className="mb-3">
                                                        <Field
                                                            name={`${optionPath}.price`}
                                                            type="number"
                                                            min="0"
                                                            className="form-input"
                                                            placeholder="Precio"
                                                            component={Input}
                                                        />
                                                        <ErrorMessage name={`${optionPath}.price`}>
                                                            { msg => <div className="text-red-500 text-xs mt-1">{msg}</div> }
                                                        </ErrorMessage>
                                                    </FormItem>
                                                </div>
                                            ) : (
                                                <div className="space-y-2">
                                                    <div className="font-semibold text-gray-800 truncate">
                                                        {opt.name || "Sin nombre"}
                                                    </div>
                                                    <div className="text-sm text-gray-600">
                                                        <span className="font-semibold">Precio:</span> ${opt.price || '0.00'}
                                                    </div>
                                                </div>
                                            )}

                                            <div className="flex justify-between mt-3 pt-2 border-t">
                                                <Button
                                                    type="button"
                                                    size="xs"
                                                    variant="twoTone"
                                                    className="flex items-center gap-1"
                                                    onClick={() =>
                                                        form.setFieldValue(`${optionPath}.isEditing`, !isEditing)
                                                    }
                                                >
                                                    <FiEdit size={14} />
                                                    <span className="hidden sm:inline">
                                                        {isEditing ? "Cerrar" : "Editar"}
                                                    </span>
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="xs"
                                                    variant="plain"
                                                    className="text-red-600 hover:text-red-700 flex items-center gap-1"
                                                    onClick={() => {
                                                        if (window.confirm("¿Eliminar esta opción?")) {
                                                            remove(optIndex)
                                                        }
                                                    }}
                                                >
                                                    <FiTrash2 size={14} />
                                                    <span className="hidden sm:inline">Eliminar</span>
                                                </Button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-4">
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="solid"
                                    onClick={() => push({ 
                                        name: '', 
                                        price: 0, 
                                        isEditing: true 
                                    })}
                                    className="shadow-sm"
                                >
                                    Agregar nueva opción
                                </Button>
                            </div>
                        </div>
                    )
                }}
            </FieldArray>
        </div>
    )
}

export default ToggleableOptions;