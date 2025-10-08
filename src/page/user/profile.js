import React, { useContext, useState } from 'react'
import ThemeContext from '../../useContext/createContext'
import logo from "../../assets/image/logo512.png"
import { MdOutlineMessage } from "react-icons/md";
import { LiaBirthdayCakeSolid } from "react-icons/lia";
import { PiGenderFemaleBold } from "react-icons/pi";
import { LuLanguages } from "react-icons/lu";
import { CiPhone } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineHealthAndSafety } from "react-icons/md";
import ProfileItemInformation from '../../component/profileItemInformation';


export default function Profile() {
    const basicInformation = [
        {
            "icon": <LiaBirthdayCakeSolid />,
            "title": "Birthday",
            "content": "16th Aug, 1981"
        },
        {
            "icon": <PiGenderFemaleBold />,
            "title": "Gender",
            "content": "Male"
        },
        {
            "icon": <LuLanguages />,
            "title": "Language",
            "content": ["English", "Spanish"]
        },
        {
            "icon": <CiPhone />,
            "title": "Phone",
            "content": "+1 123 232 232"
        },
        {
            "icon": <IoLocationOutline />,
            "title": "Address",
            "content": "3891 Ranchview DR, Bhaktapur"
        },
        {
            "icon": <MdOutlineHealthAndSafety />,
            "title": "Health Conditions",
            "content": ["Stress", "Anxity"]
        },


    ]
    const [activeTab, setActiveTab] = useState("details");
    const { state, dispatch, minimize, lowPc, convertTimestamp, DemiPc } = useContext(ThemeContext)

    return (
        <div className={`  mt-20   rounded-none relative z-0  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`}>
            <div className='  py-4 px-6 max-md:px-2 w-full h-[calc(100vh-5rem)]'>
                <div className='flex  flex-col flex-1 h-full '>
                    <div className='flex flex-col space-y-7 '>
                        <div className='flex flex-row flex-1 justify-between'>
                            <div className="flex-row flex gap-4">
                                <div className="w-20 h-20  border rounded-full">
                                    <img src={logo} alt="logo" className="w-auto h-auto rounded-full" />
                                </div>
                                <div className="flex-col justify-around items-center content-center ">

                                    <p className="text-black text-xl tracking-wide   font-semibold">William Stephan</p>
                                    <span className=" text-gray-400 text-sm ">Male  78 Years</span>
                                </div>
                            </div>
                            <div className='flex flex-row'>
                                <span className='mx-4 items-center content-center'>
                                    <button className='rounded-lg border-2 border-gray-300   bg-white cursor-pointer  p-2'><MdOutlineMessage className=' text-xl' />
                                    </button>
                                </span>

                            </div>

                        </div>
                        <div className="flex flex-col">
                            <div className="flex flex-row border-b-2 border-gray-300 space-x-6">

                                <span onClick={() => setActiveTab("details")} className={`text-lg font-normal px-2 py-2 transition-all cursor-pointer duration-300 ease-in-out ${activeTab === "details"
                                        ? "border-b-2 -mb-[2px] text-[#098458] border-[#098458]"
                                        : "text-gray-500"
                                    }`}>
                                    Details
                                </span>

                                <span onClick={() => setActiveTab("contact")} className={`text-lg font-normal px-2 py-2 transition-all cursor-pointer duration-300 ease-in-out ${activeTab === "contact"
                                        ? "border-b-2 -mb-[2px] text-[#098458] border-[#098458]"
                                        : "text-gray-500"
                                    }`}>
                                    Emergency Contact
                                </span>

                                <span onClick={() => setActiveTab("history")} className={`text-lg font-normal px-2 py-2 transition-all cursor-pointer duration-300 ease-in-out ${activeTab === "history"
                                        ? "border-b-2 -mb-[2px] text-[#098458] border-[#098458]"
                                        : "text-gray-500"
                                    }`}>
                                    Medical History
                                </span>
                            </div>
                            <div className='mt-5 mb-5'>
                                <div className="relative flex  w-full h-full">
                                    {activeTab === "details" && <div className="border-2 inset-0   md:w-[500px] border-gray-200 rounded-xl p-6 bg-white w-[380px]  transition-all duration-500 shadow-md">
                                        <h2 className="text-lg font-semibold text-gray-700 mb-4">Basic Information</h2>

                                        <div className="flex flex-col gap-6">
                                            {
                                                basicInformation.map((data) => {
                                                    return (
                                                        <ProfileItemInformation title={data.title} icon={data.icon} content={data.content} />
                                                    )
                                                })
                                            }
                                        </div>
                                    </div>
                                    }
                                    {activeTab === "contact" && <div className="border-2 inset-0   md:w-[500px] border-gray-200 rounded-xl p-6 bg-white w-[380px]  transition-all duration-500 shadow-md">
                                        <h2 className="text-lg font-semibold text-gray-700 mb-4">Emergency Contact</h2>

                                        <div className="flex flex-col gap-6">
                                            {
                                                basicInformation.map((data) => {
                                                    return (
                                                        <ProfileItemInformation title={data.title} icon={data.icon} content={data.content} />
                                                    )
                                                })
                                            }
                                        </div>
                                    </div>
                                    }
                                    {activeTab === "history" && <div className="border-2 inset-0   md:w-[500px] border-gray-200 rounded-xl p-6 bg-white w-[380px]  transition-all duration-500 shadow-md">
                                        <h2 className="text-lg font-semibold text-gray-700 mb-4">Medical History</h2>

                                        <div className="flex flex-col gap-6">
                                            <span>No History...</span>
                                        </div>
                                    </div>
                                    }

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>

    )
}
