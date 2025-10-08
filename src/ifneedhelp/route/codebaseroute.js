import React from 'react'
import SidebarCodeBase from '../company2/sidebar'
import Codehome from '../company2/codehome'
import { Route, Routes } from 'react-router-dom'

export default function Codebaseroute() {
  return (
    <>
        <SidebarCodeBase/>
          
          <Routes>
            <Route path='/' element={<Codehome />} />
           
    
          </Routes>
        
    </>
  )
}
