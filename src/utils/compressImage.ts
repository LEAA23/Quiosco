import sharp from "sharp";

//Esta funcion para poder comprimir la imagen toma una imagen como un array de Buffer
export const compressImage = async( image: File ) => {
    //Convertimos la imagen a un array Buffer
    const imageBuffer = Buffer.from( await image.arrayBuffer() );

    //redimensionamos la image, convertimos en webp y despues volvemos a convertirla en un array buffer
    const compressedImage = await sharp( imageBuffer ).resize( {width:1200} ).webp( {quality: 80} ).toBuffer();
    return compressedImage;
}