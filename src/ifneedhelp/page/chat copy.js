import React, { useContext, useState } from 'react'
import ThemeContext from '../useContext/createContext'
import { IoSearch } from "react-icons/io5";
import logo from "../assets/image/logo512.png"
import { CiFaceSmile } from "react-icons/ci";
import { ImCross } from "react-icons/im";
import { FaReply } from "react-icons/fa";
import { Link } from 'react-router-dom'
import { BsThreeDotsVertical } from "react-icons/bs";


export default function Chat() {

    const [hovermose, sethovermose] = useState("")
    const [replyTo, setreplyTo] = useState("")
    const [ShowTaskOption, setShowTaskOption] = useState("")
    const [timestamp, settimestamp] = useState("")


    const { state, dispatch, minimize, lowPc, convertTimestamp, DemiPc } = useContext(ThemeContext)
    //showEmoji



    function ShowBurger(k) {

        if (ShowTaskOption.length > 0) {
            setShowTaskOption("")

        }

        setShowTaskOption(k + 1)
        // dispatch({ type: "showisDotChatOpen" })
    }

    function Scroll() {

        // dispatch({ type: "showisDotChatOpen" })
        sethovermose("")
        // setshowEmoji("")
    }
    return (
        <div className={`  mt-20   rounded-none relative z-0  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`}>
            <div className=' bg-[rgba(0,0,0,0.1)] py-4 px-6 max-md:px-2 w-full h-[calc(100vh-5rem)]'>
                <div className='flex  flex-col flex-1 h-full '>
                    {DemiPc ? <>
                        <div className="w-[100%] rounded-xl overflow-hidden bg-white p-4 max-md:px-0 flex flex-col h-full">
                                <div className="flex flex-col h-full">

                                    <div className="flex items-center gap-4 p-4 border-b border-gray-200">
                                        <img
                                            src="https://cdn-icons-png.flaticon.com/512/387/387569.png"
                                            alt="bot"
                                            className="w-16 h-16 max-md:w-12 max-md:h-12 rounded-full"
                                        />
                                        <div>
                                            <h2 className="text-xl max-md:text-lg font-semibold">William Stephan</h2>
                                            <p className="text-sm text-gray-300">Online</p>
                                        </div>
                                    </div>

                                    <div className="flex-1 p-4 overflow-y-auto space-y-3 max-md:text-sm min-h-0">
                                        {/* Bot message */}
                                        <div className="flex items-start gap-2">
                                            <img
                                                src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png"
                                                className="w-8 h-8 rounded-full"
                                            />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>

                                        {/* User message */}
                                        {Array.from({ length: 3 }).map((_, k) => (
                                            <div onScroll={Scroll} onMouseOver={() => { sethovermose(k + 1); if (ShowTaskOption == k + 1) { setShowTaskOption(k + 1) } }} onMouseOut={() => { sethovermose(""); setShowTaskOption("") }} className="flex items-start gap-2 max-[450px]:content-between relative justify-end">
                                                <div style={{ visibility: state.isDotChatOpen || hovermose == k + 1 ? "visible" : "hidden" }} className='relative justify-evenly  self-stretch w-[10%] flex'>
                                                    <button onClick={() => ShowBurger(k)} className='dotbtn text-gray-500  max-[450px]:text-sm text-base'><BsThreeDotsVertical /></button>
                                                    {ShowTaskOption === k + 1 && (
                                                        <div className={`absolute right-14  max-md:left-[5%]  max-md:w-full duration-300 top-0 bg-white w-auto z-10 rounded-xl shadow-lg p-2`}>
                                                            <Link className='block px-2 py-1 hover:bg-slate-100 text-sm' to="/"><button>Remove</button></Link>
                                                            <Link className='block px-2 py-1 hover:bg-slate-100 text-sm' to="/"><button>Edit</button></Link>
                                                        </div>
                                                    )}
                                                    <div className='flex gap-2 items-center'>
                                                        <button onClick={() => setreplyTo(k + 1)} className='text-gray-500 text-base  max-[450px]:text-sm'><FaReply /></button>
                                                        <button onClick={() => dispatch({ type: "showEmojihandle" })} className='text-gray-500  max-[450px]:text-sm text-base'><CiFaceSmile /></button>
                                                    </div>

                                                </div>

                                                {timestamp === k + 1 && (
                                                    <span className="text-white w-auto rounded-full px-3 py-1 absolute bottom-[50px] right-20 flex bg-[rgba(0,0,0,0.766)] max-md:text-[10px] text-[13px] whitespace-nowrap z-10">
                                                        {/* {convertTimestamp(item.timestamp)} */}
                                                        2027,jan,  {k + 1}
                                                    </span>

                                                )}
                                                <div onMouseEnter={() => settimestamp(k + 1)}
                                                    onMouseLeave={() => settimestamp("")} className="bg-blue-600  max-[450px]:text-xs  max-[450px]:max-w-[60%] max-md:max-w-[70%] max-md:w-auto text-white px-4 py-2 rounded-2xl max-w-[70%]">
                                                    I want to book an appointment with a cardiologist.
                                                </div>
                                                <img
                                                    src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
                                                    className="w-8 h-8  max-[450px]:w-6  max-[450px]:h-6 rounded-full"
                                                />
                                            </div>

                                        ))}
                                        {/* More chat messages */}
                                        <div className="flex items-start gap-2">
                                            <img
                                                src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png"
                                                className="w-8 h-8 rounded-full"
                                            />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="flex flex-col">
                                                <div  className="flex-shrink-1 w-96 cursor-pointer   max-md:w-auto border-none relative top-[15px] z-0 pb-4 rounded-[20px] opacity-90 bg-[#f0f0f0] text-[rgb(80,80,80)]  py-2 px-3 mr-1">
                                                    <p>Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit  Lorem ipsum dolor sit
                                                        amex.</p>
                                                </div>
                                                <div className="flex-shrink-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%] z-10  py-2 px-3 mr-1">
                                                    Hello! How can I assist you today?
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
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
                                        <form id="messageArea" className="flex mt-1 items-center gap-2">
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
                                        {Array.from({ length: 15 }).map(() => {
                                            return (
                                                <div className="flex-row flex w-full h-16 cursor-pointer p-2 rounded-md hover:bg-[rgba(0,0,0,0.05)] justify-between items-center">
                                                    <div className="flex-row flex gap-1">
                                                        <div className="w-10 h-10 xl:w-8 xl:w-8 rounded-full">
                                                            <img src={logo} alt="logo" className="w-auto h-auto rounded-full" />
                                                        </div>
                                                        <div className="flex-col justify-between">
                                                            {/* max for << width */}
                                                            <p className="text-black text-lg xl:text-base  font-semibold">William Stephan</p>
                                                            <span className=" text-gray-400 text-[0.775rem] max-[1330px]:text-[0.65rem]">Lorem ipsum dolor sit amet...</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex-col self-stretch">
                                                        <span className="text-gray-400 self-start text-sm xl:text-xs">10:22 AM</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                            <div className="w-[70%] rounded-xl overflow-hidden bg-white p-4 flex flex-col h-full">
                                <div className="flex flex-col h-full">

                                    <div className="flex items-center gap-4 p-4 border-b border-gray-200">
                                        <img
                                            src="https://cdn-icons-png.flaticon.com/512/387/387569.png"
                                            alt="bot"
                                            className="w-16 h-16 rounded-full"
                                        />
                                        <div>
                                            <h2 className="text-xl font-semibold">William Stephan</h2>
                                            <p className="text-sm text-gray-300">Online</p>
                                        </div>
                                    </div>

                                    <div className="flex-1 p-4 overflow-y-auto space-y-3 min-h-0">
                                        {/* Bot message */}
                                        <div className="flex items-start gap-2">
                                            <img
                                                src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png"
                                                className="w-8 h-8 rounded-full"
                                            />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>

                                        {/* User message */}
                                        {Array.from({ length: 3 }).map((_, k) => (
                                            <div onScroll={Scroll} onMouseOver={() => { sethovermose(k + 1); if (ShowTaskOption == k + 1) { setShowTaskOption(k + 1) } }} onMouseOut={() => { sethovermose(""); setShowTaskOption("") }} className="flex items-start gap-2  relative justify-end">
                                                <div style={{ visibility: state.isDotChatOpen || hovermose == k + 1 ? "visible" : "hidden" }} className='relative justify-evenly self-stretch w-[10%] flex'>
                                                    <button onClick={() => ShowBurger(k)} className='dotbtn text-gray-500 text-base'><BsThreeDotsVertical /></button>
                                                    {ShowTaskOption === k + 1 && (
                                                        <div className={`absolute right-14 duration-300 top-0 bg-white w-auto z-10 rounded-xl shadow-lg p-2`}>
                                                            <Link className='block px-2 py-1 hover:bg-slate-100 text-sm' to="/"><button>Remove</button></Link>
                                                            <Link className='block px-2 py-1 hover:bg-slate-100 text-sm' to="/"><button>Edit</button></Link>
                                                        </div>
                                                    )}
                                                    <div className='flex gap-2 items-center'>
                                                        <button onClick={() => setreplyTo(k + 1)} className='text-gray-500 text-base'><FaReply /></button>
                                                        <button onClick={() => dispatch({ type: "showEmojihandle" })} className='text-gray-500 text-base'><CiFaceSmile /></button>
                                                    </div>

                                                </div>

                                                {timestamp === k + 1 && (
                                                    <span className="text-white w-auto rounded-full px-3 py-1 absolute bottom-[50px] right-20 flex bg-[rgba(0,0,0,0.766)] text-[13px] whitespace-nowrap z-10">
                                                        {/* {convertTimestamp(item.timestamp)} */}
                                                        2027,jan,  {k + 1}
                                                    </span>

                                                )}
                                                <div onMouseEnter={() => settimestamp(k + 1)}
                                                    onMouseLeave={() => settimestamp("")} className="bg-blue-600 text-white px-4 py-2 rounded-2xl max-w-[70%]">
                                                    I want to book an appointment with a cardiologist.
                                                </div>
                                                <img
                                                    src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
                                                    className="w-8 h-8 rounded-full"
                                                />
                                            </div>

                                        ))}
                                        {/* More chat messages */}
                                        <div className="flex items-start gap-2">
                                            <img
                                                src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png"
                                                className="w-8 h-8 rounded-full"
                                            />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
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
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                                                Hello! How can I assist you today?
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
                                        <form id="messageArea" className="flex mt-1 items-center gap-2">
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
                            </div>

                        </div>

                    }
                </div>
            </div>

        </div>
    )
}
