"use server"

import { s3Client } from "@/src/aws/s3";
import { prisma } from "@/src/lib/prisma";
import { ProductSchema } from "@/src/types"
import { compressImage } from "@/src/utils/compressImage";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { object } from "zod";

export const createProduct = async( data: FormData ) => {

    //Convertimos en objeto el formData para poder vaidarlo
    const objData = Object.fromEntries( data.entries() );
    const result = ProductSchema.safeParse( objData );

    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }


    //GUARDAMOS LA IMAGEN EN EL BUCKET DE AWS

    const image = result.data.image as File;
    //Comprimimos la imagen que subio el usuario
    const compressedImage = await compressImage( image );
    //Creamos una llave unica para el recurso en el bucket de AWS
    const key = `products/images/${ Date.now() }-${ image.name }.webp`

    //Guardamos la imagen en el bucket
    await s3Client.send(
        new PutObjectCommand({
            Bucket: process.env.AWS_BUCKET,
            Key: key,
            Body: compressedImage,
            ContentType: image.type
        })
    );

    //Guardamos los datos en la base de datos
    await prisma.product.create({
        data: {
            ...result.data,
            image: key
        }
    });
}