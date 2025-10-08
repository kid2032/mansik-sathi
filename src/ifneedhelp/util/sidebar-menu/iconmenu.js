import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function IconMenubar(props) {
    const {name,icon, hover,colory,link}=props
    const navigate= useNavigate()
  return (
    <div onClick={()=>navigate(`${link}`)}  style={{color:colory?"red":hover &&"#1273f3",opacity:hover && "0.677",background:hover&&"#1273f3"}} className='w-full my-[2px] cursor-pointer gap-2  h-9 relative flex text-gray-600  neutralDark rounded-lg p-1 justify-left pl-4 items-center  hover:bg-gray-200'>
        <span className='text-3xl'>{icon}</span>
       
    </div>
  )
}
