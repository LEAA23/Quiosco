"use client"

import { getImagePath } from "@/src/utils/getImagePath";
import Image from "next/image";
import { ChangeEvent, useEffect, useState } from "react"
import { TbPhotoPlus } from "react-icons/tb"

const ImageUpload = ( {image} : { image: string | undefined } ) => {
    const [imageUrl, setImageUrl] = useState("");
    const [currentImage, setCurrentImage] = useState("");

    //Creamos un URL temporal para la imagen que sube el usuario
    const handleChange = ( e: ChangeEvent<HTMLInputElement> ) => {
        const file = e.target.files?.[0];
        if(!file) return;

        const url = URL.createObjectURL(file);
        setImageUrl(url);

    }

    useEffect(() => {
        const getCurrentImage = async () => {
            console.log(image)
            if (!image) {
                setCurrentImage("");
                return;
            }

            const url = await getImagePath(image);
            setCurrentImage(url);
        };

        getCurrentImage();
    }, [image])

    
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
                    defaultValue={imageUrl? imageUrl: image }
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

            {image && !imageUrl && (
                <div
                    className="space-y-2"
                >
                    <label>Imagen actual:</label>
                    <div
                        className="relative w-64 aspect-square"
                    >
                        <Image
                            fill
                            src={ currentImage  }
                            alt="Imagen del producto"
                        />
                    </div>
                </div>
            )}
        </div>
    </>
  )
}

export default ImageUpload