import Search from '@/components/Home/Search'
import AddCart from '@/components/Shopping/AddCart'
import CartProduct from '@/components/Shopping/CartProduct'
import React from 'react'

function page() {
  return (
    <div>
        <Search/>
        <CartProduct/>
        <AddCart/>
    </div>
  )
}

export default page