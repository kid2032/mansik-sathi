import React, { useContext, useEffect, useState } from 'react'

import { CiFaceSmile } from "react-icons/ci";
import { ImCross } from "react-icons/im";
import { FaReply } from "react-icons/fa";
import { Link, useParams } from 'react-router-dom'
import { BsThreeDotsVertical } from "react-icons/bs";
import ThemeContext from '../useContext/createContext';
import axios from 'axios';

export default function Chatmessage(props) {
    const { id } = useParams()
 

    const { state, dispatch, minimize,SendMessage, lowPc, convertTimestamp, DemiPc,
        Scroll, ShowBurger, timestamp, settimestamp, ShowTaskOption, setShowTaskOption, replyTo, setreplyTo
        , hovermose, sethovermose,chatdetail, setchatdetail
    } = useContext(ThemeContext)



    useEffect(() => {
        const GetAllMessageUser = async () => {
            try {
                const res = await axios.get("http://localhost:5000/chat/displaymessage/" + id.toString(), {
                    withCredentials: true,
                });
                setchatdetail(res.data); 
            } catch (err) {
                console.error("Error fetching:", err);
            }
        };

        GetAllMessageUser();
    }, [id]);  

    useEffect(() => {
        if (chatdetail && chatdetail.messages && Array.isArray(chatdetail.messages) && chatdetail.messages.length > 0) {
            // console.log("Fetched chat messages: ", chatdetail.messages);
            // console.log("doctr",chatdetail.doctor)
        } else {
            console.log("No messages available or data is not properly structured.");
        }
    }, [chatdetail, id]);  

    return (
        <div className="flex flex-col h-full">

            <div className="flex items-center gap-4 p-4 border-b border-gray-200">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/387/387569.png"
                    alt="bot"
                    className="w-16 h-16 rounded-full"
                />
                <div>
                    <h2 className="text-xl font-semibold">{chatdetail?.doctor?.name} </h2>
                    <p className="text-sm text-gray-300">Online</p>
                </div>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 min-h-0">


                {Array.isArray(chatdetail?.messages) && chatdetail?.messages.length > 0 ?
                    (
                        chatdetail.messages[0]?.messages?.map((index, i) => {
                            
                            if (chatdetail.doctor._id === index.senderName._id) {
                                return (
                                    <div className="flex items-start gap-2">
                                        <img
                                            src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png"
                                            className="w-8 h-8 rounded-full"
                                        />
                                        <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                            {index.text}
                                        </div>
                                    </div>
                                )
                            }
                            else {
                                return(
                                    <div onScroll={Scroll} onMouseOver={() => { sethovermose(index._id); if (ShowTaskOption === index._id) { setShowTaskOption(index._id) } }} onMouseOut={() => { sethovermose(""); setShowTaskOption("") }} className="flex items-start gap-2  relative justify-end">
                                    <div style={{ visibility: state.isDotChatOpen || hovermose == index._id ? "visible" : "hidden" }} className='relative justify-evenly self-stretch w-[10%] flex'>
                                        <button onClick={() => ShowBurger(index._id)} className='dotbtn text-gray-500 text-base'><BsThreeDotsVertical /></button>
                                        {ShowTaskOption === index._id && (
                                            <div className={`absolute right-14 duration-300 top-0 bg-white w-auto z-10 rounded-xl shadow-lg p-2`}>
                                                <Link className='block px-2 py-1 hover:bg-slate-100 text-sm' to="/"><button>Remove</button></Link>
                                                <Link className='block px-2 py-1 hover:bg-slate-100 text-sm' to="/"><button>Edit</button></Link>
                                            </div>
                                        )}
                                        <div className='flex gap-2 items-center'>
                                            <button onClick={() => setreplyTo(index._id)} className='text-gray-500 text-base'><FaReply /></button>
                                            <button onClick={() => dispatch({ type: "showEmojihandle" })} className='text-gray-500 text-base'><CiFaceSmile /></button>
                                        </div>

                                    </div>

                                    {timestamp === index._id && (
                                        <span className="text-white w-auto rounded-full px-3 py-1 absolute bottom-[50px] right-20 flex bg-[rgba(0,0,0,0.766)] text-[13px] whitespace-nowrap z-10">
                                            {convertTimestamp(index.timestamp)}

                                        </span>

                                    )}
                                    <div onMouseEnter={() => settimestamp(index._id)}
                                        onMouseLeave={() => settimestamp("")} className="bg-blue-600 text-white px-4 py-2 rounded-2xl max-w-[70%]">
                                        {index.text}
                                    </div>
                                    <img
                                        src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
                                        className="w-8 h-8 rounded-full"
                                    />
                                </div>

                                )
                            }

                        }))
                    : (
                        <p>No messages available</p>
                    )



                }



                <div className="flex items-start gap-2">
                    <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                    <div className="flex flex-col">
                        <div style={{ width: "400px" }} className="flex-shrink-1 cursor-pointer border-none relative top-[15px] z-0 pb-4 rounded-[20px] opacity-90 bg-[#f0f0f0] text-[rgb(80,80,80)]  py-2 px-3 mr-1">
                            <p>Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit
                                amex.</p>
                        </div>
                        <div className="flex-shrink-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%] z-10  py-2 px-3 mr-1">
                            Hello! How can I assist you today?
                        </div>
                    </div>
                </div>
                {/* {isTyping && (
                    <div className="flex items-start gap-2">
                        <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                        <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">Typing...</div>
                    </div>
                )} */}

            </div>

            {/* Input Section */}
            <div className="p-4 border-t   border-gray-200">
                {replyTo &&
                    <div className='h-14 w-full relative duration-300 bg-white text-black text-center content-center text-base font-medium'>
                        <div className='flex-auto flex'>
                            <p>Hello How r you?</p>

                        </div>
                        <span className='text-black border-none text-xs bg-none absolute right-[2%] cursor-pointer top-[1%]'> <ImCross onClick={() => setreplyTo("")} /></span>
                    </div>

                }
                <form id="messageArea" onSubmit={(e)=>{e.preventDefault();SendMessage(id)}} className="flex mt-1 items-center gap-2">
                    <div className="relative flex-1">
                        <input
                            value={state.chatmessage}
                            onChange={(e) =>
                                dispatch({ type: 'handleChatMessageChange', nextvalue: e.target.value })
                            }
                            type="text"
                            id="text"
                            name="msg"
                            required
                            autoComplete="off"
                            placeholder="Type your message..."
                            className="w-full px-4 pr-10 py-2 border rounded-full outline-none focus:ring-2 focus:ring-blue-500"
                        />


                    </div>
                </form>
            </div>
        </div>

    )
}
