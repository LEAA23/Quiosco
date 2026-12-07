import ProductTable from '@/components/products/ProductTable';
import Heading from '@/components/ui/Heading';
import { prisma } from '@/src/lib/prisma';
import React from 'react';

const getProducts = async( page : number, pageSize : number ) => {

  const skip = ( page - 1 ) * pageSize

  const products = await prisma.product.findMany({
    take: pageSize,
    skip: skip,
    include: {
      category: true
    }
  });
  return products;
}

export type ProductsWithCategories = Awaited< ReturnType< typeof getProducts > >

const ProductsPage = async( { searchParams } : { searchParams: { page: string } } ) => {

  const page = +searchParams.page || 1;
  const pageSize = 10
  const products = await getProducts( page, pageSize );
  return (
    <>
      <Heading>
        Administrar Productos
      </Heading>

      <ProductTable
        products={ products }
      />
    </>
  )
}

export default ProductsPage;