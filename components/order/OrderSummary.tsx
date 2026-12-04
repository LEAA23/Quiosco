"use client"
import { useStore } from "@/src/store/store"
import ProductDetails from "./ProductDetails";
import { useMemo } from "react";
import { formatCurrency } from "@/src/utils";
import createOrder from "@/actions/create-order";
import { OrderSquema } from "@/src/squema";
import { toast } from "react-toastify";


const OrderSummary = () => {
  const order = useStore( state => state.order );
  const cleanOrder = useStore( state => state.cleanOrder );
  const total = useMemo(() => order.reduce((total, product) => ( product.quantity * product.price ) + total, 0) ,[order]);

  const handleCreateOrder = async( formData : FormData ) => {

    const data = {
      name: formData.get("name"),
      total,
      order
    }
    console.log(data)

    const result = OrderSquema.safeParse( data );
    
    if(!result.success) {
      result.error.issues.forEach((issue) => {
        toast.error( issue.message );
      })

      return;
    }

    const response = await createOrder( data );
    if( response?.errors ) {
      response.errors.forEach(issue => {
        toast.error( issue.message )
      })
    }

    toast.success("Pedido realizado correctamente");
    cleanOrder();
  }

  return (
    <aside className="md:h-screen md:overflow-y-scroll md:w-64 lg:w-96 p-5">
        <h1 className="text-4xl text-center font-black">Mi pedido</h1>

        {order.length === 0? (
          <p className="text-center my-10">El pedido esta vac&iacute;o</p>
        ) : (
          <div className="mt-5">
            {order.map(item => (
              <ProductDetails
                key={item.id}
                item={item}
              />
            ))}

            <p className="text-2xl mt-20 text-center">
              Total a pagar: {""}
              <span className="font-bold ">{formatCurrency(total)}</span>
            </p>

            <form 
              className="w-full mt-10 space-y-5"
              action={ handleCreateOrder }
            >
              <input 
                className="bg-white border  border-gray-100 p-2 w-full"
                placeholder="Tu Nombre"
                name="name"
                type="text" 
              />

              <input type="submit"
                className="py-2 uppercase rounded text-white bg-black w-full text-center cursor-pointer font-bold"
                value="Confirmar pedido" 
              />
            </form>
          </div>
        )}
    </aside>
  )
}

export default OrderSummary