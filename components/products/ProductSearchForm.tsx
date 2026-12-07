"use client"

import { SearchSquema } from '@/src/types'
import { redirect } from 'next/navigation'
import React from 'react'
import { toast } from 'react-toastify'

const ProductSearchForm = () => {

  const handleAction = ( formData: FormData ) => {
    const data = {
      search: formData.get("search")
    }

    const result = SearchSquema.safeParse( data );
    if(!result.success) {
      result.error.issues.forEach(issue => {
        toast.error(issue.message)
      }) 

      return;
    }

    redirect(`/admin/products/search?search=${ result.data.search }`);
  }

  return (
    <form
      action={handleAction}
      className='flex items-center'
    >
        <input type="text" placeholder='Buscar producto' className='p-2 placeholder-gray-400 w-full' name='search' />
        <input type="submit" value="Buscar" className='bg-indigo-600 p-2 uppercase text-white cursor-pointer'/>
    </form>
  )
}

export default ProductSearchForm