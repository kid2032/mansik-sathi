import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { IoSendSharp } from "react-icons/io5";
import remarkGfm from 'remark-gfm';
import { IoStopCircleSharp } from "react-icons/io5";
import ReactMarkdown from 'react-markdown';
import ThemeContext from '../useContext/createContext';
export default function Chatbotapp(props) {
    const { chatOpen, setchatOpen, chatbotmessage, isTyping } = props
    const {profileUser} = useContext(ThemeContext)
    const [message, setmessage] = useState("")

    useEffect(() => {
        console.log(chatbotmessage)
    }, [profileUser._id])
    

    const sendMessageToChat = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:5000/chatbot/chatbot/'+profileUser._id, {
                "message": message,
                "sender": profileUser._id
            }, { withCredentials: true });

          
                setmessage("")
            

        } catch (error) {
            console.error('User fetch error:', error);
        }

    };

    return (
        <div className="fixed inset-0 z-20 bg-black bg-opacity-50 flex items-center justify-center transition duration-300">
            <div className="bg-white rounded-xl w-full md:w-8/12 xl:w-6/12 h-[70%] flex flex-col shadow-lg relative">


                <button onClick={() => setchatOpen(!chatOpen)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-red-600 transition duration-300">✕</button>

                <div className="flex items-center gap-4 p-4 border-b border-gray-200">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/387/387569.png"
                        alt="bot"
                        className="w-16 h-16 rounded-full"
                    />
                    <div>
                        <h2 className="text-xl font-semibold">Medical Chatbot</h2>
                        <p className="text-sm text-gray-600">Ask me anything!</p>
                    </div>
                </div>

                <div className="space-y-3 p-4  overflow-y-auto h-[calc(100%-100px)]">
                    {/* Bot message */}
                    {/* <div className="flex items-start gap-2">
                        <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                        <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                            Hello! How can I assist you today?
                        </div>
                    </div> */}

                    {/* User message */}
                    {/* <div className="flex items-start gap-2 justify-end">
                        <div className="bg-blue-600 text-white px-4 py-2 rounded-2xl max-w-[70%]">
                            I want to book an appointment with a cardiologist.
                        </div>
                        <img src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png" className="w-8 h-8 rounded-full" />
                    </div> */}

                    {/* <div className="flex items-start gap-2">
                        <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                        <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                            Hello! How can I assist you today?
                        </div>
                    </div> */}

                    {/* User message */}
                    <div className="flex items-start gap-2">
                        <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                        <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">
                            Hello! How can I assist you today?
                        </div>
                    </div>
                    {Array.isArray(chatbotmessage) && chatbotmessage.map((index) => {
                        console.log(index)
                        return (
                            <>
                                {(index.role == "user") ?
                                    <div className="flex items-start gap-2 justify-end">
                                        <div className="bg-[#1fbf5d] text-white px-4 py-2 rounded-2xl max-w-[70%]">
                                            {index.message}
                                        </div>
                                        <img src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png" className="w-8 h-8 rounded-full" />
                                    </div>
                                    :
                                    <div className="flex items-start gap-2">
                                        <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                                        <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%] overflow-auto">
                                            <ReactMarkdown children={index.message} remarkPlugins={[remarkGfm]} />
                                        </div>
                                    </div>

                                }

                            </>
                        )
                    })}
                    {isTyping && (
                        <div className="flex items-start gap-2">
                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" className="w-8 h-8 rounded-full" />
                            <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-[70%]">Typing...</div>
                        </div>
                    )}




                </div>



                <div className="p-4 border-t border-gray-200">
                    <form onSubmit={sendMessageToChat} id="messageArea" className="flex items-center gap-2">
                        <input value={message} onChange={(e) => setmessage(e.target.value)} disabled={isTyping}
                            type="text"
                            id="text"
                            name="msg"
                            required
                            autoComplete="off"
                            placeholder="Type your message..."
                            className="flex-1 px-4 py-2 border rounded-full outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {isTyping?
                    <button
                   disabled
                    id="send"
                    className="bg-[#098458] text-white px-4 py-2 rounded-full hover:bg-[#39e04fa1] transition"
                >
                   <IoStopCircleSharp />
                </button>:
                <button
                type="submit"
                id="send"
                className="bg-[#098458] text-white px-4 py-2 rounded-full hover:bg-[#39e04fa1] transition"
            >
                <IoSendSharp />
            </button>    
                    }
                        
                    </form>
                </div>
            </div>
        </div>
    )
}
