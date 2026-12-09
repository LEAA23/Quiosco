import Heading from "@/components/ui/Heading"
import Link from "next/link"

const notFound = () => {
  return (
    <div className="text-center">
        <Heading>
            Producto No Encontrado
        </Heading>
        
        <Link
            href={"/admin/products"}
            className="bg-amber-400 text-black px-10 py-3 text-xl text-center fotn-bold cursor-pointer w-full lg:w-auto"
        >
            Ir a productos
        </Link>
    </div>
  )
}

export default notFound