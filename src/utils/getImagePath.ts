"use server"

import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3Client } from "../aws/s3";

export const getImagePath = async( imagePath: string ) => {
    const baseUrl = "products/images/";

    if( imagePath.startsWith( baseUrl ) ) {
        //La imagen es una imagen almacenada en el bucket de AWS
        const commnad =  new GetObjectCommand({
            Bucket: process.env.AWS_BUCKET,
            Key: imagePath
        });
    
        const imageURL = await getSignedUrl(
            s3Client,
            commnad,
            {expiresIn: 60 * 60 * 24}
        )
        
        return imageURL;
        
    } else {
        return `/products/${ imagePath }.jpg`
    }
}