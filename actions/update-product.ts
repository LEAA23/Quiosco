"use server"

import { s3Client } from "@/src/aws/s3";
import { prisma } from "@/src/lib/prisma";
import { ProductSchema } from "@/src/types";
import { compressImage } from "@/src/utils/compressImage";
import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { revalidatePath } from "next/cache";

const updateProduct = async( data: FormData, id: number ) => {
    //Convertimos en objeto el formData para poder vaidarlo
    const objData = Object.fromEntries( data.entries() );
    const result = ProductSchema.safeParse( objData );

    if(!result.success) {
        return {
            errors: result.error.issues
        }
    }

    //Consultamos el producto que se quiere actualizar
    const product = await prisma.product.findUnique({
        where: {
            id
        }
    });

    //Eliminamos del bucket la imagen previa del bucket si es que subio una nueva el usuario
    if( product?.image !== result.data.image.name ) {
        await s3Client.send(
            new DeleteObjectCommand({
                Bucket: process.env.AWS_BUCKET,
                Key: product?.image
            })
        );
    }

    console.log(result.data)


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
    await prisma.product.update({
        where: {
            id
        },
        data: {
            ...result.data,
            image: key
        }
    });

    revalidatePath("/admin/products")
}

export default updateProduct;