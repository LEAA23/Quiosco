import ProductTable from '@/components/products/ProductTable';
import Heading from '@/components/ui/Heading';
import { prisma } from '@/src/lib/prisma';
import React from 'react';

const getProducts = async() => {
  const products = await prisma.product.findMany();
  return products;
}

const ProductsPage = async() => {
  const products = await getProducts();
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