import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'
import React from 'react'

function Layout() {
  return (
    <div className='min-h-screen bg-[#2A7A9d] font-body'>
    <NavBar />
    <Outlet />
    </div>
  )
}

export default Layout