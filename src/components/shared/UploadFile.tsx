import React, { useState, useEffect } from "react";
import Cropper from "react-easy-crop";
import Upload from "@/components/ui/Upload";
import Button from "@/components/ui/Button";
import { HiOutlineCloudUpload, HiOutlinePencil, HiOutlineTrash } from "react-icons/hi";
import { uploadImages } from "@/services/FileService";
import toast from "../ui/toast";
import Notification from "@/components/ui/Notification";

const UploadFile = ({ imageUrl, onFileChange }: { imageUrl?: string; onFileChange: (fileUrl: string | null) => void }) => {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [serverImage, setServerImage] = useState<string | null>(imageUrl || null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [isEditing, setIsEditing] = useState(false);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

    useEffect(() => {
        if (!isEditing && imageUrl !== serverImage) {
          setServerImage(imageUrl || null);
        }
      }, [imageUrl, serverImage, isEditing]);

    const handleFileChange = (uploadedFile: File) => {
        if (!uploadedFile.type.startsWith("image/")) {
            toast.push(
                <Notification title="Error" type="danger" duration={2500}>
                    Por favor, sube un archivo de imagen válido (jpeg, png, gif).
                </Notification>,
                { placement: "top-center" }
            );
            return;
        }

        setFile(uploadedFile);
        const previewUrl = URL.createObjectURL(uploadedFile);
        setPreview(previewUrl);
        setIsEditing(true);
    };

    const handleRemove = () => {
        setFile(null);
        setPreview(null);
        setServerImage(null);
        setIsEditing(false);
        onFileChange(null);
    };

    const onCropComplete = (croppedArea: any, croppedAreaPixels: any) => {
        setCroppedAreaPixels(croppedAreaPixels);
    };

    const handleUpload = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        if (!file) {
            toast.push(
                <Notification title="Error" type="danger" duration={2500}>
                    Por favor, selecciona un archivo antes de subir.
                </Notification>,
                { placement: "top-center" }
            );
            return;
        }

        const formData = new FormData();
        formData.append("image_file", file);

        try {
            const response: any = await uploadImages(formData);
            const imageUrl = response.data.result?.image_url || "";
            if (imageUrl) {
                setServerImage(imageUrl);
                onFileChange(imageUrl);
                setIsEditing(false);

                toast.push(
                    <Notification title="Éxito" type="success" duration={2500}>
                        Archivo subido exitosamente
                    </Notification>,
                    { placement: "top-center" }
                );
            } else {
                throw new Error("No se recibió una URL válida");
            }
        } catch (error) {
            toast.push(
                <Notification title="Error" type="danger" duration={2500}>
                    Hubo un error al subir el archivo.
                </Notification>,
                { placement: "top-center" }
            );
        }
    };

    return (
        <div className="flex flex-col items-center">
            {serverImage || preview ? (
                <div className="relative w-full max-w-md">
                    {!isEditing ? (
                        <img 
                            src={serverImage || preview || ""} 
                            alt="Imagen subida" 
                            className="w-full rounded-lg shadow-md" 
                        />
                    ) : (
                        <div className="relative w-full" style={{ height: "400px" }}>
                            <Cropper
                                image={preview || serverImage || ""}
                                crop={crop}
                                zoom={zoom}
                                aspect={4 / 3}
                                onCropChange={setCrop}
                                onZoomChange={setZoom}
                                onCropComplete={onCropComplete}
                                cropShape="rect"
                                showGrid={false}
                            />
                        </div>
                    )}

                    <div className="absolute top-2 right-2 flex gap-2">
                        {!isEditing ? (
                            <>
                                <Button 
                                    type="button" 
                                    className="border border-gray-300 text-gray-700 bg-white hover:bg-gray-100" 
                                    onClick={() => setIsEditing(true)}
                                >
                                    <HiOutlinePencil className="mr-2" /> Editar
                                </Button>
                                <Button 
                                    className="border border-red-500 text-red-500 bg-white hover:bg-red-100" 
                                    onClick={handleRemove}
                                >
                                    <HiOutlineTrash className="mr-2" /> Eliminar
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button 
                                    type="button" 
                                    onClick={() => setIsEditing(false)}
                                >
                                    Guardar Cambios
                                </Button>
                                <Button 
                                    className="border border-red-500 text-red-500 bg-white hover:bg-red-100" 
                                    onClick={handleRemove}
                                >
                                    <HiOutlineTrash className="mr-2" /> Cancelar
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            ) : (
                <Upload onChange={(files) => handleFileChange(files[0])}>
                    <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 text-center cursor-pointer">
                        <HiOutlineCloudUpload className="text-6xl text-gray-500 mx-auto" />
                        <p className="mt-4 text-gray-700">
                            Arrastra tu imagen aquí, o <span className="text-blue-500">haz clic para subir</span>
                        </p>
                        <p className="text-sm text-gray-500 mt-1">Formatos soportados: jpeg, png, gif</p>
                    </div>
                </Upload>
            )}

            {(!serverImage && preview) && (
                <div className="mt-4">
                    <Button 
                        variant="solid" 
                        onClick={handleUpload} 
                        disabled={!file} 
                        type="button"
                    >
                        Subir Imagen
                    </Button>
                </div>
            )}
        </div>
    );
};

export default UploadFile;