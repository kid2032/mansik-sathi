import React, { useContext, useEffect, useState } from 'react'
import Sidebar from '../component/sidebar'
import Navbar from '../component/navbar'
import { Route, Routes } from 'react-router-dom'

import Home from '../page/user/home'

import axios from 'axios'
import Chat from '../page/chat'
import Profile from '../page/user/profile'
import ThemeContext from '../useContext/createContext'
import Doctor from '../page/user/doctor'
import SingleDoctor from '../page/singleDoctor'
import Appointment from '../page/appointment'
import ConsultantDoctor from '../page/consultantDoctor'



export default function HospitalUserroute() {
  const {profileUser, setprofileUser,chattypingMessage, setchattypingMessage,chatdetail, setchatdetail} = useContext(ThemeContext)
  

useEffect(() => {
  const fetchuser = async () => {
    try {
      const response = await axios.get("http://localhost:5000/user/profile", {
        withCredentials: true,
      });
      setprofileUser(response.data.user); 
    } catch (error) {
      console.error("User fetch error:", error);
    }
  };

  fetchuser();
}, []);


  return (
    <>
     <Sidebar />
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/doctors' element={<Doctor />} />
            <Route path='/chat' element={<Chat />} />
            <Route path='/chat/:id' element={<Chat />} />
            <Route path='/user-profile' element={<Profile />} />
            <Route path='/doctors/dr-name' element={<SingleDoctor />} />
            <Route path='/appointment' element={<Appointment />} />
            <Route path='/appointment/physcology' element={<ConsultantDoctor />} />
    
          </Routes>
          
    </>
  )
}
