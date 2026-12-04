import Heading from '@/components/ui/Heading'
import { prisma } from '@/src/lib/prisma'
import React from 'react'

const getPendingOrders = async() => {
  const orders = await prisma.order.findMany({
    where: {
      status: false
    },
    include: {
      orderProducts: {
        include: {
          product: true
        }
      }
    }
  });
  return orders;
}

const OrdersPage = async () => {
  const orders = await getPendingOrders();

  return (
    <>
      <Heading>
        Administrar Ordenes
      </Heading>
    </>
  )
}

export default OrdersPage