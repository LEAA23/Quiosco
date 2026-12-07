import z from "zod";
import { Order, OrderProducts, Product } from "../generated/prisma/client";

export type OrderItem = Pick<Product, "id" | "name" | "price"> & {
    quantity: number,
    subtotal: number
}

export type OrderWithProducts = Order & {
    orderProducts: ( OrderProducts & {
        product: Product
    } )[]
}

export const SearchSquema = z.object({
    search: z.string().trim().min(1, { message: "La busqueda no puede ir vacia" })
})