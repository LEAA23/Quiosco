"use server"

import { OrderSquema } from "@/src/squema";

export const createOrder = async( data: unknown ) => {
    const result = OrderSquema.safeParse( data );

    if( !result.success ) {
        return {
            errors: result.error.issues
        }
    }

    try {
        
    } catch (error) {
        console.log( error );
    }
}

export default createOrder;