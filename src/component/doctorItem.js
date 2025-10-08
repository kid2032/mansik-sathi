import React from 'react'
import { MdOutlineMessage } from "react-icons/md";

export default function DoctorItem(props) {
    const {index,i}=props
    return (
        <div key={index} className='group bg-white mb-4   rounded-lg shadow-md border-[rgb(0,0,0,0.1)] border-2 w-60 h-auto hover:bg-[#1fbf5d] transition-colors duration-300 ease-in-out'>
            <div className='flex flex-col'>
                <div className='relative'>
                    <img
                        className='h-64 w-full bg-cover p-[2px] rounded-xl'
                        src={i.image} alt='doctor' />
                    <span className='absolute right-3 bottom-3 '>
                        <button className='rounded-full bg-white cursor-pointer  p-2'><MdOutlineMessage className='text-purple-900 text-xl' />
                        </button>
                    </span>
                </div>
                <div className='p-3'>
                    <p className='text-black cursor-default font-medium transition-colors duration-300  group-hover:text-white'>{i.name}</p>
                    <span className='text-gray-500 cursor-default font-normal text-[13px] transition-colors duration-300 group-hover:text-gray-100 '>{i.title}</span>

                </div>
            </div>
        </div>

    )
}
