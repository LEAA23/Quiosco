import { prisma } from "@/src/lib/prisma"
import { notFound } from "next/navigation";

const getProductById = async( id: string ) => {
    const product = await prisma.product.findUnique({
        where: {
            id: +id
        }
    });

    if(!product) {
        notFound();
    }

    return product;
}

const EditProductsPage = async( { params } : { params: { id: string } } ) => {
    const product = await getProductById( params.id );
    console.log(product)
  return (
    <div>EditProductsPage</div>
  )
}

export default EditProductsPage