"use server"
import { prisma } from "@/src/lib/prisma";
import { revalidatePath } from "next/cache";

const completeOrder = async( formData : FormData ) => {

    const orderId = formData.get("order_id")!
    try {
        await prisma.order.update({
            where: {
                id: +orderId
            },
            data: {
                status: true,
                orderReadyAt: new Date( Date.now() )
            }
        });

        revalidatePath( "/admin/orders" );
    } catch (error) {
        console.log(error)
    }
    
}

export default completeOrder;