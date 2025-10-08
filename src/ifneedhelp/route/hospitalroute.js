import React, { useEffect, useState } from 'react'
import Sidebar from '../component/sidebar'
import Navbar from '../component/navbar'
import { Route, Routes } from 'react-router-dom'
import Doctor from '../page/doctor'
import Home from '../page/home'
import Lottie from 'react-lottie';
import logo from "../assets/lottie/bot.json";
import Chatbotapp from '../component/chatbotapp'
import { io } from 'socket.io-client';
import axios from 'axios'
import Chat from '../page/chat'
import Profile from '../page/profile'



export default function Hospitalroute() {
  const [chatOpen, setchatOpen] = useState(false)
  const [chatbotmessage, setchatbotmessage] = useState([])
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
        const response = await axios.get('http://localhost:5000/chatbot/chatbot/6875f92afdabdac549f3e870', { withCredentials: true });
     
       const sortedMessages = response.data.message.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)); // Sort messages (oldest first)
       console.log(sortedMessages)
        setchatbotmessage(sortedMessages);
       
      } catch (error) {
        console.error('User fetch error:', error);
      }
    
};

fetchMessages();
}, [])


useEffect(() => {
  // if (!videoid) return;
  const socket = io('http://localhost:5000', { withCredentials: true });

  socket.emit("joinPost", "6875f92afdabdac549f3e870");
 
  socket.on("createchatmessage", (message) => {
    if (message.thread === "6875f92afdabdac549f3e870") {
      setchatbotmessage((prev) => [...prev, message])
    }

  })

  socket.on("botTyping", (isTyping) => {
    setIsTyping(isTyping);  
});

  return () => {
    if (socket) {
      socket.emit("leavePost", "6875f92afdabdac549f3e870");
      socket.disconnect();
    }
  };

}, [])

  return (
    <>
     <Sidebar />
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/doctors' element={<Doctor />} />
            <Route path='/chat' element={<Chat />} />
            <Route path='/chat/:id' element={<Chat />} />
            <Route path='/profile' element={<Profile />} />
    
          </Routes>
          {chatOpen && <Chatbotapp isTyping={isTyping} chatbotmessage={chatbotmessage} chatOpen={chatOpen} setchatOpen={setchatOpen}/>}
          <div  onClick={()=>setchatOpen(true)} className="w-28 fixed h-20 rounded-full cursor-pointer right-1 bottom-1 md:w-28 md:h-20">
            <Lottie   options={defaultOptions} height="100%" width="100%" />
          </div>
    </>
  )
}
