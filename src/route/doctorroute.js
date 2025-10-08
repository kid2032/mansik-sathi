import React, { useContext, useEffect, useState } from 'react'
import Sidebar from '../component/sidebar'
import Navbar from '../component/navbar'
import { Route, Routes } from 'react-router-dom'
import Doctor from '../page/user/doctor'
import Home from '../page/user/home'
import Lottie from 'react-lottie';
import logo from "../assets/lottie/bot.json";
import Chatbotapp from '../component/chatbotapp'
import { io } from 'socket.io-client';
import axios from 'axios'
import Chat from '../page/chat'
import Profile from '../page/user/profile'
import ThemeContext from '../useContext/createContext'
import DoctorProfile from '../page/doctor/doctor-profile'
import DoctorSidebar from '../component/doctorsidebar'
import DoctorAppointment from '../page/doctor/appointment'
import DoctorPatient from '../page/doctor/patientHistory'
import Settingprofile from '../page/doctor/settingprofile'
import DoctorDashboard from '../page/doctor/dashboard'
import DoctorApprovePatient from '../page/doctor/approvePatient'



export default function HospitalDoctorroute() {
  const [chatOpen, setchatOpen] = useState(false)

  const [chatbotmessage, setchatbotmessage] = useState([])
  const {profileUser, setprofileUser,chattypingMessage, setchattypingMessage,chatdetail, setchatdetail} = useContext(ThemeContext)
  const [isTyping, setIsTyping] = useState(false);





  return (
    <>
     <DoctorSidebar />
          <Navbar />
          <Routes>
            <Route path='/' element={<DoctorDashboard />} />
            
            <Route path='/chat' element={<Chat />} />
            <Route path='/chat/:id' element={<Chat />} />
            <Route path='/appointment' element={<DoctorAppointment />} />
            <Route path='/approve-appointment' element={<DoctorApprovePatient />} />

            <Route path='/patients' element={<DoctorPatient />} />
            <Route path='/setting' element={<Settingprofile />} />
            <Route path='/profile' element={<DoctorProfile />} />
    
          </Routes>
    </>
  )
} 
