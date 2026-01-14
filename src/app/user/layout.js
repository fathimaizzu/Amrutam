import Footer from '@/components/Footer'
import AppDetails from '@/components/Home/AppDetails'
import Navbar from '@/components/Navbar'
import React from 'react'

function layout({children}) {
  return (
    <div>
        <Navbar/>
        {children}
        <AppDetails/>
        <Footer/>

    </div>
  )
}

export default layout