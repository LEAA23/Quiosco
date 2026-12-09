"use client"
import { createProduct } from '@/actions/create-product'
import updateProduct from '@/actions/update-product'
import { ProductSchema } from '@/src/types'
import { redirect, useParams } from 'next/navigation'
import React from 'react'
import { toast } from 'react-toastify'


const EditProductForm = ( { children } : { children: React.ReactNode } ) => {

    const params = useParams();
    const id = +params.id!;

    const handleSubmit = async(formData : FormData) => {
        const data = {
            name: formData.get("name"),
            price: formData.get("price"),
            categoryId: formData.get("categoryId"),
            image: formData.get("image")
        }
        const result = ProductSchema.safeParse(data);
        if(!result.success) {
            result.error.issues.map(issue => {
                toast.error(issue.message);
            });
            return;

        }

        const formDataWithImage = new FormData();
        formDataWithImage.append("name", result.data.name);
        formDataWithImage.append("price", String(result.data.price) );
        formDataWithImage.append("categoryId", String(result.data.categoryId) );
        formDataWithImage.append("image", result.data.image);

        const response = await updateProduct(formDataWithImage, id);
        if(response?.errors) {
            response.errors.forEach(issue => {
                toast.error( issue.message );
            });
            return;
        }

        toast.success("Producto actualizado correctamente");
        redirect("/admin/products");
    } 

  return (
    <div className='bg-white mt-10 px-5 py-10 rounded-md shadow-md max-w-3xl mx-auto'>
        <form
            action={handleSubmit}
            className='space-y-5'
        >
            {children}

            <input 
                type="submit" 
                className='bg-indigo-600 hover:bg-indigo-800 text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer'
                value="Guardar cambios" 
            />

        </form>
    </div>
  )
}

export default EditProductForm;