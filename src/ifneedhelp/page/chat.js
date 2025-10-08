import React, { useContext, useEffect, useState } from 'react'
import ThemeContext from '../useContext/createContext'
import { IoSearch } from "react-icons/io5";
import logo from "../assets/image/logo512.png"
import { CiFaceSmile } from "react-icons/ci";
import { ImCross } from "react-icons/im";
import { FaReply } from "react-icons/fa";
import { Link, useLocation, useParams } from 'react-router-dom'
import { BsThreeDotsVertical } from "react-icons/bs";
import Chatmessage from '../component/chatmessage';
import Nochatmessage from '../component/nochatmessage';
import axios from 'axios';


export default function Chat() {

    const {id}= useParams()
    const [loading, setLoading] = useState(true);
    const [messageuser, setmessageuser] = useState([])
    const [chatdetail, setchatdetail] = useState([])
    const { state, dispatch, minimize,getRelativeTime, lowPc, convertTimestamp, DemiPc, GetAllMessageUser,

        Scroll, ShowBurger, timestamp, settimestamp, ShowTaskOption, setShowTaskOption, replyTo, setreplyTo
        , hovermose, sethovermose } = useContext(ThemeContext)

    useEffect(() => {
        const GetAllMessageUser = async () => {
            try {

                const res = await axios.get("http://localhost:5000/chat/displayallmessageduser", {
                    withCredentials: true,
                });
                dispatch({ type: "setallDisplayeduser", nextvalue: res.data.messages })

                setmessageuser(res.data.messages)

            } catch (err) {
                console.error("Error fetching:", err);
            }
            setLoading(false);
        };
        // if (messageuser && Array.isArray(participants) && participants.length > 0) {

        //     FetchPaticipantUser();
        //   }
        GetAllMessageUser();
    }, []);

    useEffect(() => {
        const GetAllMessageUser = async () => {
            try {

                const res = await axios.get("http://localhost:5000/chat/displaymessage/"+id.toString(), {
                    withCredentials: true,
                });
                console.log(res.data)
                setchatdetail(res.data)

            } catch (err) {
                console.error("Error fetching:", err);
            }
            setLoading(false);
        };
       
        GetAllMessageUser();
    }, []);


    useEffect(() => {
        if (messageuser.length > 0) {
            console.log("New messages:", messageuser);
        }

        if(id){
            console.log(id)
        }
    }, [messageuser]);




    if (loading) return <p>Loading...</p>;

    return (
        <div className={`  mt-20   rounded-none relative z-0  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`}>
            <div className=' bg-[rgba(0,0,0,0.1)] py-4 px-6 max-md:px-2 w-full h-[calc(100vh-5rem)]'>
                <div className='flex  flex-col flex-1 h-full '>
                    {DemiPc ? <>
                        <div className="w-[100%] rounded-xl overflow-hidden bg-white p-4 max-md:px-0 flex flex-col h-full">
                            <Chatmessage />
                        </div>

                    </> :


                        <div className='flex-row h-full   flex gap-5 flex-1'>
                            <div className="rounded-xl w-[30%] p-4 bg-white flex flex-col h-full overflow-hidden">
                                <div className="flex flex-col h-full space-y-4 p-1">
                                    {/* Search Bar */}
                                    <div className="flex h-9 flex-row border-2 w-full text-base bg-gray-100 border-b-gray-300 rounded-xl">
                                        <IoSearch className="text-base font-normal border-none w-8 h-full text-gray-300" />
                                        <input
                                            type="text"
                                            value={state.doctorsearch}
                                            onChange={(e) =>
                                                dispatch({ type: "handledoctorSearchChange", nextvalue: e.target.value })
                                            }
                                            className="mb-4 font-normal w-full rounded-xl rounded-l-none focus:outline-none p-2 focus:text-gray-500 bg-gray-100 text-gray-300 h-full"
                                            placeholder="Search..."
                                        />
                                    </div>

                                    {/* Doctor List */}
                                    <div className="flex flex-col space-y-2 flex-1 overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-xl [&::-webkit-scrollbar-track]:bg-gray-100 w-full">
                                       
                                        {Array.isArray(messageuser)&& messageuser.map((index) => {
                                            return (
                                                <a href={`/chat/${index.user_detail._id}`} className="flex-row flex w-full h-16 cursor-pointer p-2 rounded-md hover:bg-[rgba(0,0,0,0.05)] justify-between items-center">
                                                    <div className="flex-row flex gap-1">
                                                        <div className="w-10 h-10 xl:w-8 rounded-full">
                                                            <img src={logo} alt="logo" className="w-auto h-auto rounded-full" />
                                                        </div>
                                                        <div className="flex-col justify-between">
                                                            {/* max for << width */}
                                                            <p className="text-black text-lg xl:text-base  font-semibold">{index.user_detail.name}</p>
                                                            <span className=" text-gray-400 text-[0.775rem] max-[1330px]:text-[0.65rem]">{index.msg_detail.text.length>15?index.msg_detail.text.slice(0,15)+"...":index.msg_detail.text}</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex-col self-stretch">
                                                        <span className="text-gray-400 self-start text-sm xl:text-xs">{getRelativeTime(index.msg_detail.timestamp)}</span>
                                                    </div>
                                                </a>
                                            );
                                        })}

                                    </div>
                                </div>
                            </div>
                            <div className="w-[70%] rounded-xl overflow-hidden bg-white p-4 flex flex-col h-full">
                                {id?
                                <Chatmessage chatdetail={chatdetail}/>:<Nochatmessage />
                                }
                            </div>

                        </div>

                    }
                </div>
            </div>

        </div>
    )
}
