import React from 'react'

import { Route, Router, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import AllHotels from './pages/AllHotels'
import RoomDetails from './pages/RoomDetails'
import MyBookings from './pages/MyBookings'
import Layout from './pages/dashboardHotel/Layout'
import AddHotel from './pages/dashboardHotel/AddHotel'
import HotelList from './pages/dashboardHotel/HotelList'
import Dashboard from './pages/dashboardHotel/Dashboard'
import Navbar from './components/Navbar'
import Experience from './pages/Experience'
import About from './pages/About'


const App=()=> {

  const isDashboard = useLocation().pathname.includes("dashboard")
  return (
    <>
      
      {!isDashboard && < Navbar/>}
      <div className='min-h-[70vh]'>

      
        
           <Routes>
       <Route path='/' element={<Home/>}/>
      <Route path='/hotels' element={<AllHotels/>}/>
      <Route path='/experience' element={<Experience/>}/>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/rooms/:id' element={<RoomDetails/>}/>
       <Route path='/my-bookings' element={<MyBookings/>}/>
       <Route path='/dashboard' element={<Layout/>}>
      <Route index element={<Dashboard/>}/>

          <Route path='add-hotel' element={<AddHotel/>}/>
           <Route path='hotel-list'  element={<HotelList/>}/>
           
       
       
       </Route>
      </Routes>
        
     
       </div>
    </>
  )
}

export default App