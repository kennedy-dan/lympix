import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import layout from '@/app/layout'

const Layout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div>
        <Navbar />
        {children}
        <Footer />
    </div>
  )
}

export default Layout