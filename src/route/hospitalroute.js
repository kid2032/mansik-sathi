import React, { useContext, useEffect, useState } from 'react'

import Navbar from '../component/navbar'
import { Route, Routes } from 'react-router-dom'

import Lottie from 'react-lottie';
import logo from "../assets/lottie/bot.json";
import Chatbotapp from '../component/chatbotapp'
import { io } from 'socket.io-client';
import axios from 'axios'
import Chat from '../page/chat'
import ThemeContext from '../useContext/createContext'
import HospitalUserroute from './userroute'
import HospitalDoctorroute from './doctorroute'



export default function Hospitalroute() {
  const [chatOpen, setchatOpen] = useState(false)

  const [chatbotmessage, setchatbotmessage] = useState([])
  const {profileUser, setprofileUser,chattypingMessage, setchattypingMessage,chatdetail, setchatdetail} = useContext(ThemeContext)
  const [isTyping, setIsTyping] = useState(false);
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: logo,
    rendererSettings: {
        preserveAspectRatio: "xMidYMid slice"
    }
};

useEffect(() => {
  const fetchMessages = async () => {
   
      try {
        const response = await axios.get('http://localhost:5000/chatbot/chatbot/'+profileUser._id, { withCredentials: true });
     
       const sortedMessages = response.data.message.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)); // Sort messages (oldest first)
   
        setchatbotmessage(sortedMessages);
       
      } catch (error) {
        console.error('User fetch error:', error);
      }
    
};

fetchMessages();
}, [profileUser._id])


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

useEffect(() => {
  if (!profileUser || !profileUser._id) return;

  const socket = io("http://localhost:5000", { withCredentials: true });
  console.log("Socket connected for user:", profileUser._id);

  socket.emit("joinPost", profileUser._id);

  socket.on("createchatmessage", (message) => {
    if (message.thread === profileUser._id) {
      setchatbotmessage((prev) => [...prev, message]);
    }
  });
  socket.on("writechatmessage", (message) => {
    console.log(message)
    // ✅ Append new message to chatdetail.messages
    setchatdetail((prevDetail) => {
      if (!prevDetail || !Array.isArray(prevDetail.messages)) return prevDetail;

      return {
        ...prevDetail,
        messages: [...prevDetail.messages, message],
      };
    });
  });



  socket.on("messageTyping", (isTyping) => {
    setchattypingMessage(isTyping);
  });

  socket.on("botTyping", (isTyping) => {
    setIsTyping(isTyping);
  });

  return () => {
    socket.emit("leavePost", profileUser._id);
    socket.disconnect();
  };
}, [profileUser]); // run this effect only when profileUser is fetched



  return (
    <>
     
          <Navbar />
          <Routes>
            
            <Route path='/user/*' element={<HospitalUserroute />} />
            <Route path='/doctor/*' element={<HospitalDoctorroute />} />
            <Route path='/chat' element={<Chat />} />
            <Route path='/chat/:id' element={<Chat />} />
    
          </Routes>
          {chatOpen && <Chatbotapp isTyping={isTyping} chatbotmessage={chatbotmessage} chatOpen={chatOpen} setchatOpen={setchatOpen}/>}
          <div  onClick={()=>setchatOpen(true)} className="w-28 fixed h-20 rounded-full cursor-pointer right-1 bottom-1 md:w-28 md:h-20">
            <Lottie   options={defaultOptions} height="100%" width="100%" />
          </div>
    </>
  )
}
