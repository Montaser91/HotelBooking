import React from 'react'

import SideNavbar from '../../components/dashboard/SideNavbar'
import { Outlet } from 'react-router-dom'
import Navbar from '../../components/NavBar'

const Layout=()=> {
  return (
    <div className='flex flex-col h-screen'>
        
          <Navbar/>
        

       
          <div className='flex h-full mt-[170px] md:mt-[200px]'>
 
    <SideNavbar/>
  
<div >
     <Outlet/>
</div>
        </div>
        


    </div>
  )
}

export default Layout