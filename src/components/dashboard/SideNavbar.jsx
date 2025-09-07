import React from 'react'
import { NavLink } from 'react-router-dom'


const SideNavbar=()=> {

        const sideNavbarLinks = [
            {name:"Dashboard", path:"/dashboard"},
            {name:"Add Hotel", path:"/dashboard/add-hotel"},
            {name:"Hotel List", path:"/dashboard/hotel-list"},
        ]
  return (
    <div className='w-35 md:w-65 border-r h-full text-base
     border-gray-300 flex flex-col
      transition-all duration-500 mt-5 '>

            {sideNavbarLinks.map((item)=>(
               
               <NavLink  end={item.path === "/dashboard"} 
                to={item.path}  className={({ isActive }) =>
                    `md:block  text-center py-2
                 px-4 transition ${isActive  ?
                     "bg-[#f9db98] text-black font-semibold":
                     "text-gray-600"}` }


               
               >

                 {item.name}

               </NavLink>
              
))}
    </div>
  )
}

export default SideNavbar;