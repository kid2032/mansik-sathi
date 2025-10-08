import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Menubar(props) {
  
  const location = useLocation();
    const {name,icon, hover,colory,link}=props
    const navigate= useNavigate()
    
   useEffect(() => {
    
   }, [link])
   

  return (
    <div onClick={()=>navigate(`${link}`)}  style={{color:colory?"red":hover &&"#1273f3",opacity:hover && "0.677",background:hover&&"#1273f3"}}
     className={`w-full my-[2px] ${location.pathname==`${link}`? 'bg-[#1fbf5d] hover:bg-[#1fbf5ce7] text-white':'hover:bg-gray-200 text-gray-600'} cursor-pointer gap-2  h-9 relative flex text-gray-600  neutralDark rounded-lg p-1 justify-left pl-4 items-center  `}>
        <span className='text-xl'>{icon}</span>
        <p className=''>{name}</p>
    </div>
  )
}
