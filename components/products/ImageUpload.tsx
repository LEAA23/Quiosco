"use client"

import Image from "next/image";
import { ChangeEvent, useState } from "react"
import { TbPhotoPlus } from "react-icons/tb"

const ImageUpload = () => {
    const [imageUrl, setImageUrl] = useState("");

    //Creamos un URL temporal para la imagen que sube el usuario
    const handleChange = ( e: ChangeEvent<HTMLInputElement> ) => {
        const file = e.target.files?.[0];
        if(!file) return;

        const url = URL.createObjectURL(file);
        setImageUrl(url);

    }
    
  return (
    <>
        <div
            className="space-y-2"
        >
            <label className="text-slate-800">Imagen de producto</label>
            <div
                className="relative cursor-pointer hover:opacity-70 transition p-10 border-neutral-300 flex flex-col justify-center 
                items-center gap-4 text-neutral-600 bg-slate-100"
            >
                <label className="text-lg font-semibold flex flex-col items-center cursor-pointer" htmlFor="image">
                    <TbPhotoPlus size={50} />
                    Seleccionar imagen
                </label>
                <input 
                    id="image" 
                    name="image" 
                    type="file" 
                    accept="image/*" 
                    className="hidden"
                    onChange={handleChange}
                />

                {imageUrl && (
                    <div
                        className="absolute inset-0 h-full w-full"
                    >
                        <Image
                            src={imageUrl}
                            style={{ objectFit: "contain" }}
                            fill
                            alt="Imagen del producto"
                        />
                    </div>
                )}

            </div>
        </div>
    </>
  )
}

export default ImageUpload