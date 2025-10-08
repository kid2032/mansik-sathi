import React, { useContext } from 'react'
import ThemeContext from '../useContext/createContext'
import { Link } from 'react-router-dom'

export default function ConsultantDoctor() {
    const { minimize, lowPc } = useContext(ThemeContext)

    return (
        <div className={`  mt-20    rounded-none relative z-0  overflow-x-hidden ${lowPc ? 'w-100vw ml-0' : `${minimize ? 'w-[calc(100vw-6rem)] ml-24' : 'w-[calc(100vw-16rem)] ml-64'}`}`}>
            <div className="flex flex-col lg:flex-row flex-wrap mx-3 sm:mx-20 md:mx-20 lg:mx-0 justify-around xl:justify-center gap-6 xl:gap-20">
                {
                    Array.from({length:5}).map(()=>{
                        return(
                            <div className="w-full xl:w-[584px] bg-white rounded-lg p-5 xl:p-10">
                            <div className="flex flex-col">
                                <div className="flex space-x-5 pb-6 border-b-2">
                                    <img
                                        alt="Dr. Amit Khanal"
                                        loading="lazy"
                                        width={100}
                                        height={100}
                                        decoding="async"
                                        data-nimg={1}
                                        srcSet="https://www.grandehospital.com/_next/image?url=https%3A%2F%2Fcms.grandehospital.com%2Fstorage%2FDoctor%2F21%2F6983_Dr.AmitKhanal.JPG&w=128&q=75"
                                        src="https://www.grandehospital.com/_next/image?url=https%3A%2F%2Fcms.grandehospital.com%2Fstorage%2FDoctor%2F21%2F6983_Dr.AmitKhanal.JPG&w=128&q=75"
                                        style={{ color: "transparent" }}
                                    />
                                    <div className="flex flex-col space-y-4">
                                        <h2 className="text-[#454545] text-base lg:text-lg font-semibold">
                                            Dr. Amit Khanal
                                        </h2>
                                        <div className="flex flex-col sm:flex-row space-x-2 lg:space-x-5 items-center text-sm md:text-base">
                                            <p className="font-semibold text-[#444545] capitalize">
                                                Dentistry and Dental Surgery
                                            </p>
                                            <div className="flex flex-row gap-4">
                                                <div className="w-[10px] h-[10px] rounded-full bg-[#cbd1d3] my-1 sm:m-2" />
                                                <Link
                                                    className="text-[#238751] font-semibold whitespace-nowrap"
                                                    to="/user/doctors/dr-name"
                                                >
                                                    View Profile
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                            </div>
                        </div>
        
                        )
                    })
                }
            </div>

        </div>
    )
}
