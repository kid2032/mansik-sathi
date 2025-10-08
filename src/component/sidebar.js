import React, { useContext, useEffect, useState } from 'react'
import { FaClinicMedical } from "react-icons/fa";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import Menubar from '../util/sidebar-menu/menubar';
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FaRegCalendarCheck } from "react-icons/fa";
import { RiHome6Fill } from "react-icons/ri";
import { IoBed } from "react-icons/io5";
import { FaSackDollar } from "react-icons/fa6";
import { LuStethoscope } from "react-icons/lu";
import { MdOutlinePeople } from "react-icons/md";
import { LiaPeopleCarrySolid } from "react-icons/lia";
import { FaRegUser } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";
import { IoMdLogOut } from "react-icons/io";
import { Link, useLocation, useParams } from 'react-router-dom';
import IconMenubar from '../util/sidebar-menu/iconmenu';
import ThemeContext from '../useContext/createContext';
export default function Sidebar() {


    const { minimize, setminimize, lowPc, MinimizeSidebar } = useContext(ThemeContext)


    const MenuData = [
        {
            "id": 1,
            "icon": <RiHome6Fill />,
            "name": "Dashboard",
            "link": "/user/"
        },
        {
            "id": 2,
            "icon": <FaRegCalendarCheck />,
            "name": "Appointment",
            "link": "/user/appointment"
        },
        {
            "id": 3,
            "icon": <IoBed />,
            "name": "Chat",
            "link": "/chat"
        },
        {
            "id": 4,
            "icon": <FaSackDollar />,
            "name": "Payment",
            "link": "/payment"
        },

    ]
    const ManagementData = [
        {
            "id": 1,
            "icon": <LuStethoscope />,
            "name": "Doctor",
            "link": "/user/doctors"
        },
        // {
        //     "id": 2,
        //     "icon": <MdOutlinePeople />,
        //     "name": "Patient",
        // },
        // {
        //     "id": 3,
        //     "icon": <LiaPeopleCarrySolid />,
        //     "name": "Inpatient",
        // },


    ]

    const SettingData = [
        {
            "id": 1,
            "icon": <FaRegUser />,
            "name": "User",
            "link":"/user/user-profile"
        },
        {
            "id": 2,
            "icon": <IoIosSettings />,
            "name": "Setting",
        },

    ]


    return (
        <>

            {lowPc ? <>
                <div className={`h-screen w-64 ${minimize ? 'hidden' : 'block'}  border-r-2 z-20 border-b-lime-950 fixed left-0 top-0 bg-slate-50`}>
                    <div className={`sidebar  transition transition-all duration-300`}>
                        <div className='p-3  border-b-2 border-b-gray-300'>
                            <div className='flex my-1 flex-row gap-3 justify-between'>
                                <div className='flex flex-row gap-2 justify-around'>
                                    <span className='bg-[#098458] rounded-lg p-2 '>
                                        {/* border border-[5px] border-[#49acde] */}
                                        <FaClinicMedical className='text-white text-xl ' />
                                    </span>
                                    <h2 className=' leading-none text-2xl font-medium p-[5px] text-black'>ManasikSathi</h2>
                                </div>
                                <div className='justify-center self-center'>
                                    <MdOutlineKeyboardArrowLeft onClick={MinimizeSidebar} className='border border-[1px] border-[#7f8081e6] p-1 font-semibold rounded-lg text-[22px]' />
                                </div>
                            </div>

                        </div>
                        <div className='p-3 h-full flex flex-col justify-between '>
                            <div className='flex my-1 flex-col'>
                                <p className=' text-[1rem] font-normal p-[5px] text-gray-400'>Menu</p>
                                <div className='flex flex-col'>
                                    {MenuData.map((index) => {
                                        return (
                                            <Menubar link={index?.link ? index.link : "/user"} name={index.name} icon={index.icon} hover={false} />

                                        )
                                    })}
                                </div>
                            </div>
                            <div className='flex  my-1 flex-col'>
                                <p className=' text-[1rem] font-normal p-[5px] text-gray-400'>Management</p>
                                <div className='flex  my-1 flex-col'>
                                    {ManagementData.map((index) => {
                                        return (
                                            <Menubar link={index?.link ? index.link : "/user"} name={index.name} icon={index.icon} hover={false} />

                                        )
                                    })}
                                </div>
                            </div>

                            <div className='flex my-1 flex-col'>
                                <p className=' text-[1rem] font-normal p-[5px] text-gray-400'>Menu</p>
                                <div className='flex flex-col'>
                                    {SettingData.map((index) => {
                                        return (
                                            <Menubar link={index?.link ? index.link : "/user"} name={index.name} icon={index.icon} hover={false} />

                                        )
                                    })}
                                </div>
                            </div>

                            <div className='flex hello flex-col  mt-auto'>

                                <Menubar colory={"red"} name={"Logout"} icon={<IoMdLogOut />} hover={false} />

                            </div>


                        </div>

                    </div>

                </div>


            </> :
                <div className={`h-screen ${minimize ? 'w-24' : 'w-64'}  border-r-2 z-10 border-b-lime-950 fixed left-0 top-0 bg-slate-50`}>
                    <div className={`sidebar ${minimize ? 'hidden' : 'block'} transition transition-all duration-300`}>
                        <div className='p-3  border-b-2 border-b-gray-300'>
                            <div className='flex my-1 flex-row gap-3 justify-between'>
                                <div className='flex flex-row gap-2 justify-around'>
                                    <span className='bg-[#098458] rounded-lg p-2 '>
                                        {/* border border-[5px] border-[#49acde] */}
                                        <FaClinicMedical className='text-white text-xl ' />
                                    </span>
                                    <h2 className=' leading-none text-2xl font-medium p-[5px] text-black'>ManasikSathi</h2>
                                </div>
                                <div className='justify-center self-center'>
                                    <MdOutlineKeyboardArrowLeft onClick={MinimizeSidebar} className='border border-[1px] border-[#7f8081e6] p-1 font-semibold rounded-lg text-[22px]' />
                                </div>
                            </div>

                        </div>
                        <div className='p-3 h-full flex flex-col justify-between '>
                            <div className='flex my-1 flex-col'>
                                <p className=' text-[1rem] font-normal p-[5px] text-gray-400'>Menu</p>
                                <div className='flex flex-col'>
                                    {MenuData.map((index) => {
                                        return (
                                            <Menubar link={index?.link ? index.link : "/user"} name={index.name} icon={index.icon} hover={false} />

                                        )
                                    })}
                                </div>
                            </div>
                            <div className='flex  my-1 flex-col'>
                                <p className=' text-[1rem] font-normal p-[5px] text-gray-400'>Management</p>
                                <div className='flex  my-1 flex-col'>
                                    {ManagementData.map((index) => {
                                        return (
                                            <Menubar link={index?.link ? index.link : "/user"} name={index.name} icon={index.icon} hover={false} />

                                        )
                                    })}
                                </div>
                            </div>

                            <div className='flex my-1 flex-col'>
                                <p className=' text-[1rem] font-normal p-[5px] text-gray-400'>Menu</p>
                                <div className='flex flex-col'>
                                    {SettingData.map((index) => {
                                        return (
                                            <Menubar link={index?.link ? index.link : "/user"} name={index.name} icon={index.icon} hover={false} />

                                        )
                                    })}
                                </div>
                            </div>

                            <div className='flex hello flex-col  mt-auto'>

                                <Menubar colory={"red"} name={"Logout"} icon={<IoMdLogOut />} hover={false} />

                            </div>


                        </div>

                    </div>
                    <div className={`sidebar ${minimize ? 'block' : 'hidden'} transition transition-all duration-300`}>
                        <div className='p-3  border-b-2 border-b-gray-300'>
                            <div className='flex my-1 flex-row gap-3 justify-between'>
                                <div className='flex flex-row gap-2 justify-around'>
                                    <span className='bg-[#098458] rounded-lg p-2 '>
                                        {/* border border-[5px] border-[#49acde] */}
                                        <FaClinicMedical className='text-white text-xl ' />
                                    </span>
                                </div>
                                <div className='justify-center self-center'>
                                    <MdOutlineKeyboardArrowRight onClick={MinimizeSidebar} className='border border-[1px] border-[#7f8081e6] p-1 font-semibold rounded-lg text-[22px]' />
                                </div>
                            </div>

                        </div>
                        <div className='p-3 h-full overflow-y-auto   flex flex-col justify-between '>
                            <div className='flex my-1    border-b-2 border-gray-300 flex-col'>
                                {/* <p className=' text-[1rem] font-normal p-[5px] text-gray-400'>Menu</p> */}
                                <div className='flex space-y-4 flex-col'>
                                    {MenuData.map((index) => {
                                        return (
                                            <IconMenubar link={index?.link ? index.link : "/user"} name={index.name} icon={index.icon} hover={false} />

                                        )
                                    })}
                                </div>
                            </div>
                            <div className='flex  my-1  border-b-2 border-gray-300 flex-col'>
                                {/* <p className=' text-[1rem] font-normal p-[5px] text-gray-400'>Management</p> */}
                                <div className='flex  my-1 space-y-4  flex-col'>
                                    {ManagementData.map((index) => {
                                        return (
                                            <IconMenubar link={index?.link ? index.link : "/user"} name={index.name} icon={index.icon} hover={false} />

                                        )
                                    })}
                                </div>
                            </div>

                            <div className='flex my-1  border-b-2 border-gray-300 flex-col'>
                                {/* <p className=' text-[1rem] font-normal p-[5px] text-gray-400'>Menu</p> */}
                                <div className='flex space-y-4  flex-col'>
                                    {SettingData.map((index) => {
                                        return (
                                            <IconMenubar link={index?.link ? index.link : "/user"} name={index.name} icon={index.icon} hover={false} />

                                        )
                                    })}
                                </div>
                            </div>

                            <div className='flex hello flex-col space-y-4   mt-auto'>

                                <IconMenubar colory={"red"} name={"Logout"} icon={<IoMdLogOut />} hover={false} />

                            </div>


                        </div>

                    </div>

                </div>

            }
        </>
    )
}
